import { Server } from "socket.io";
import { User } from "../models/user.models.js";
import { socketAuth } from "../middleware/socketAuth.middleware.js";
import { validateOrderAccess } from "../services/orderAuth.service.js";

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });


  io.use(socketAuth);

  io.on("connection", (socket) => {
    console.log(
      "🔐 Socket connected:",
      socket.user._id.toString(),
      socket.user.role
    );

    // Personal room
    socket.join(socket.user._id.toString());

    //JOIN ORDER ROOM
    socket.on("JOIN_ORDER", async ({ orderId }) => {
      try {
        await validateOrderAccess(orderId, socket.user);
        socket.join(orderId);

        socket.emit("JOIN_ORDER_SUCCESS", {
          orderId
        });
      } catch (error) {
        socket.emit("JOIN_ORDER_ERROR", {
          message: error.message
        });
      }
    });

    //LIVE LOCATION UPDATE (DELIVERY ONLY)

    socket.on("LOCATION_UPDATE", async ({ orderId, lat, lng }) => {
      try {
        // Only delivery partner can send GPS
        if (socket.user.role !== "delivery") {
          throw new Error("Only delivery partner can send location");
        }

        const parsedLat = Number(lat);
        const parsedLng = Number(lng);
        if (!orderId || !Number.isFinite(parsedLat) || !Number.isFinite(parsedLng)) {
          throw new Error("Valid orderId and location coordinates required");
        }

        // Validate order access
        const order = await validateOrderAccess(orderId, socket.user);

        // Save location to DB
        await User.findByIdAndUpdate(socket.user._id, {
          location: {
            type: "Point",
            coordinates: [parsedLng, parsedLat]
          }
        });

        const payload = {
          orderId: order._id.toString(),
          lat: parsedLat,
          lng: parsedLng,
          updatedAt: new Date()
        };

        // Broadcast to both the order room and the customer's personal room
        // (Socket.IO deduplicates clients present in both rooms)
        console.log(`📡 Broadcasting DELIVERY_LOCATION_UPDATE for order ${orderId}:`, { lat: parsedLat, lng: parsedLng });
        io.to(order._id.toString()).to(order.orderBy.toString()).emit("DELIVERY_LOCATION_UPDATE", payload);
      } catch (error) {
        socket.emit("LOCATION_ERROR", {
          message: error.message
        });
      }
    });

    socket.on("disconnect", () => {
      console.log("🔴 Socket disconnected:", socket.user._id.toString());
    });
  });

  return io;
};
