import React, { useEffect, useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Switch } from "@headlessui/react";
import { HiOutlineLogout, HiOutlineTruck } from "react-icons/hi";
import { logout } from "../redux/authSlice";
import { clearOrders } from "../redux/orderSlice";
import { useSocket } from "../context/SocketContext";
import api from "../utils/api";

export default function DeliveryNavbar({ isOnline, onToggleAvailability, activeOrder }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const socket = useSocket();
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = async () => {
        if (loggingOut) return;
        setLoggingOut(true);
        try {
            await api.get("/users/logout");
        } catch (error) {
            console.error("Logout request failed:", error);
        } finally {
            dispatch(logout());
            dispatch(clearOrders());
            setLoggingOut(false);
            navigate("/login", { state: { role: "delivery" }, replace: true });
        }
    };

    const [locationStatus, setLocationStatus] = useState("Initializing...");
    const watchIdRef = useRef(null);
    const lastUpdateRef = useRef(0);

    // activeOrder passed from parent to ensure sync
    // But if parent doesn't have it (e.g. initial load), tracking might delay.
    // That's acceptable.

    useEffect(() => {
        if (!socket) return;
        // Listen for assignments to update UI if needed (though parent handles activeOrder)
    }, [socket]);

    useEffect(() => {
        const shouldTrack =
            activeOrder &&
            ["processed", "shipped"].includes(activeOrder.status) &&
            socket;

        if (!shouldTrack) {
            setLocationStatus(isOnline ? "Waiting for Order..." : "Offline");
            if (watchIdRef.current !== null) {
                navigator.geolocation.clearWatch(watchIdRef.current);
                watchIdRef.current = null;
            }
            return;
        }

        if (!navigator.geolocation) {
            setLocationStatus("⚠️ GPS Not Supported");
            return;
        }

        let cancelled = false;
        lastUpdateRef.current = 0;
        setLocationStatus("📍 Broadcasting GPS...");

        const emitPosition = (pos, force = false) => {
            if (cancelled) return;
            const { latitude, longitude } = pos.coords;
            const now = Date.now();

            if (!force && now - lastUpdateRef.current < 4000) return;
            lastUpdateRef.current = now;

            socket.emit("LOCATION_UPDATE", {
                orderId: String(activeOrder._id),
                lat: latitude,
                lng: longitude
            });
            setLocationStatus("📍 Broadcasting GPS...");
        };

        const startWatching = (highAccuracy) => {
            if (watchIdRef.current !== null) {
                navigator.geolocation.clearWatch(watchIdRef.current);
            }

            watchIdRef.current = navigator.geolocation.watchPosition(
                (pos) => emitPosition(pos),
                (err) => {
                    if (cancelled) return;
                    console.warn("Geolocation error:", err.message);
                    if (highAccuracy) {
                        // Fallback for laptops/desktops or indoors where high-accuracy GPS times out
                        startWatching(false);
                    } else {
                        setLocationStatus("⚠️ GPS Error");
                    }
                },
                {
                    enableHighAccuracy: highAccuracy,
                    timeout: highAccuracy ? 10000 : 15000,
                    maximumAge: highAccuracy ? 0 : 15000
                }
            );
        };

        // Send an immediate initial fix so the customer sees the marker right away
        navigator.geolocation.getCurrentPosition(
            (pos) => emitPosition(pos, true),
            () => {
                // Fallback low-accuracy initial fix
                navigator.geolocation.getCurrentPosition(
                    (pos) => emitPosition(pos, true),
                    () => {},
                    { enableHighAccuracy: false, timeout: 15000, maximumAge: 15000 }
                );
            },
            { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
        );

        startWatching(true);

        const handleConnect = () => {
            socket.emit("JOIN_ORDER", { orderId: String(activeOrder._id) });
            navigator.geolocation.getCurrentPosition(
                (pos) => emitPosition(pos, true),
                () => {},
                { enableHighAccuracy: false, timeout: 15000, maximumAge: 15000 }
            );
        };

        const handleLocationError = (err) => {
            console.error("LOCATION_ERROR:", err);
            if (!cancelled) setLocationStatus("⚠️ Tracking Sync Error");
        };

        socket.on("connect", handleConnect);
        socket.on("LOCATION_ERROR", handleLocationError);

        return () => {
            cancelled = true;
            socket.off("connect", handleConnect);
            socket.off("LOCATION_ERROR", handleLocationError);
            if (watchIdRef.current !== null) {
                navigator.geolocation.clearWatch(watchIdRef.current);
                watchIdRef.current = null;
            }
        };
    }, [isOnline, activeOrder?._id, activeOrder?.status, socket]);

    return (
        <div className="fixed top-0 inset-x-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm transition-all duration-300">
            <div className="px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 shadow-inner">
                        <HiOutlineTruck size={24} />
                    </div>
                    <div>
                        <h1 className="font-extrabold text-xl text-slate-800 tracking-tight">Partner App</h1>
                        <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></span>
                            <p className="text-xs font-semibold text-slate-500">{locationStatus}</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end mr-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isOnline ? "YOU ARE ONLINE" : "GO ONLINE"}</span>
                        <Switch
                            checked={isOnline}
                            onChange={onToggleAvailability}
                            className={`${isOnline ? 'bg-emerald-600' : 'bg-slate-200'} relative inline-flex h-7 w-12 items-center rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2`}
                        >
                            <span className={`${isOnline ? 'translate-x-6' : 'translate-x-1'} inline-block h-5 w-5 transform rounded-full bg-white shadow lg transition duration-200 ease-in-out`} />
                        </Switch>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="p-2.5 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                        title="Logout"
                        aria-label="Logout"
                    >
                        <HiOutlineLogout size={22} />
                    </button>
                </div>
            </div>
        </div>
    );
}

