# 🛒 UniMart – Grocery Delivery & Real-Time Tracking Platform

UniMart is a full-stack grocery delivery web application that connects customers with delivery partners through a seamless shopping and delivery experience. Customers can browse groceries, place orders, and track their deliveries in real time, while delivery partners can manage incoming orders and share their live location.

The application consists of two primary portals:
- **Customer Portal:** Browse products, manage carts, place orders, and track deliveries.
- **Delivery Partner Portal:** Manage availability, accept or reject orders, and update delivery status.

---

## 1. Features & Functionality

### 👤 Customer Portal
- User registration and login with role-based authentication.
- Browse groceries across six categories.
- Search and filter products.
- Add products to cart and manage quantities.
- Persistent cart and wishlist.
- Save delivery addresses using location services.
- Place orders and view order history.
- Track delivery partners on a live map.
- View delivery routes and estimated arrival time.
- Submit ratings and reviews after successful delivery.
- Light and dark theme support.

### 🛵 Delivery Partner Portal
- Secure delivery partner login.
- Online/offline availability toggle.
- Receive delivery requests in real time.
- Accept or reject incoming orders.
- Start and complete deliveries.
- Share live GPS location with customers.
- Navigate to customer addresses using Google Maps.

### 📍 Real-Time Tracking
- Live delivery partner location updates.
- Interactive map using Leaflet and OpenStreetMap.
- Driving route visualization using OSRM.
- Estimated delivery time calculation.
- Real-time order status updates without page refresh.

---

## 2. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite 7 |
| Styling | Tailwind CSS v4 |
| State Management | Redux Toolkit, React Context |
| Routing | React Router |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Real-Time Communication | Socket.IO |
| Authentication | JWT, bcrypt |
| Maps | Leaflet, OpenStreetMap, OSRM, Nominatim |
| 3D Elements | Three.js, React Three Fiber, Drei |

---

## 3. Application Architecture

UniMart follows a client-server architecture.

### Frontend
The React application handles the user interface, navigation, authentication state, shopping cart, order management, and live tracking interface.

### Backend
The Express and Node.js server handles API requests, authentication, authorization, business logic, order processing, and real-time communication.

### Database
MongoDB stores application data through Mongoose models.

The main database models are:

- **User:** Stores user information, roles, addresses, favourites, and authentication-related data.
- **Order:** Stores products, customer details, delivery partner assignment, payment information, order status, and timeline.
- **Review:** Stores customer ratings and feedback for completed deliveries.

### Application Flow

1. Customer browses products and adds items to the cart.
2. Customer places an order through the checkout process.
3. Backend stores the order in MongoDB.
4. Available delivery partners receive order requests.
5. A partner accepts the order and starts the delivery.
6. Partner location updates are shared through Socket.IO.
7. Customer receives live location and order status updates.
8. Partner completes the delivery, and the order status changes to delivered.

---

## 4. Authentication & Security

- Passwords are hashed using bcrypt with 10 salt rounds.
- JWT-based authentication using access and refresh tokens.
- Authentication tokens are handled through HTTP-only cookies.
- Protected routes use authentication middleware.
- Role-based access control separates customer, delivery partner, and admin permissions.
- Socket connections are authenticated.
- Order-level authorization restricts tracking access to the customer and assigned delivery partner.

---

## 5. Real-Time Communication

Socket.IO is used to support communication between customers, delivery partners, and the backend.

Important events include:

| Event | Purpose |
|---|---|
| `JOIN_ORDER` | Join an order-specific tracking room |
| `LOCATION_UPDATE` | Send delivery partner location |
| `DELIVERY_LOCATION_UPDATE` | Share live location with the customer |
| `ORDER_UPDATED` | Notify clients about order status changes |
| `DELIVERY_REQUEST` | Send a new delivery request |
| `NEW_ORDER_ASSIGNED` | Notify about an assigned order |

The application also uses REST API fallback for delivery location updates.

---

## 6. Order Management

The application follows the following order lifecycle:

`pending → processed → shipped → delivered`

- **Pending:** Order has been placed.
- **Processed:** Delivery partner has accepted the order.
- **Shipped:** Delivery partner has started the delivery.
- **Delivered:** Order has been successfully completed.

Order status changes are recorded in the order timeline with timestamps and descriptions.

---

## 7. Setup & Installation

### Prerequisites
- Node.js
- MongoDB
- npm
- Git

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd UniMart
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY=your_access_expiry

REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=your_refresh_expiry

CORS_ORIGIN=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

*Note: Update directory names, environment variable names, and npm commands according to the actual project configuration before publishing.*

---

## 8. Screenshots & Project Demonstration

A visual walkthrough of UniMart is available in the project presentation. It demonstrates the customer experience, grocery shopping, order management, delivery partner portal, and real-time tracking functionality through screenshots and short screen recordings.

📊 **[View UniMart Project Walkthrough]([YOUR_GOOGLE_DRIVE_PPT_LINK](https://docs.google.com/presentation/d/13RWOil75d05dcBAcmIm-ugz7VPGeswO0AjfJSRK29u0/edit?usp=sharing))**

🎥 **[Watch Project Demo]([YOUR_VIDEO_DEMO_LINK](https://drive.google.com/file/d/1FgosxoGGtodRH61HICTtwaYmq-Uw23Pf/view?usp=sharing))**

---

## 9. AI Development Experience – Code0

During the development of UniMart, I used the Code0 VS Code extension as a supporting tool to explore implementation approaches and better understand certain technical concepts.

It was particularly useful when exploring features that involved technologies I was still learning to integrate.

### 1. Exploring Map Integration

I had an idea of adding live maps and delivery tracking to the application, but initially needed a better understanding of how map functionality could be integrated into a React application.

Code0 helped me explore:
- How mapping libraries such as Leaflet can be integrated with React.
- How OpenStreetMap can be used as a map tile provider.
- How browser geolocation can provide the delivery partner's coordinates.
- How route information and location markers can be displayed on a map.

This helped me understand the different components involved in building the map-based tracking experience.

### 2. Understanding Real-Time Tracking

While working on live delivery tracking, I explored how location updates could be communicated between the delivery partner and the customer.

Code0 helped me understand the role of Socket.IO in real-time communication, including how location events can be emitted and received.

I then examined the application flow to understand how these updates connect the delivery partner's dashboard with the customer's tracking page.

### 3. Exploring Frontend and Backend Integration

During development, I also used Code0 to explore how frontend components communicate with backend APIs.

It helped me understand API integration patterns, request-response handling, and how frontend state can be updated after backend operations.

I independently reviewed the relevant components, API calls, and backend routes to understand how these pieces worked together.

### Independent Verification

Code0 was used as a learning and implementation-support tool, not as a replacement for understanding or testing the application.

I reviewed the suggested approaches, examined the relevant code, and tested the implemented functionality through the application's customer and delivery partner workflows.

---

## 10. Testing & Known Limitations

### Testing
The main application workflows were checked manually, including:

- Customer registration and login.
- Delivery partner authentication.
- Product browsing and cart operations.
- Order placement and order history.
- Delivery partner order acceptance and status updates.
- Real-time location updates and map tracking.
- Order completion and customer reviews.

### Known Limitations

- Product data is currently hardcoded on the frontend.
- Cash on Delivery is the currently implemented payment option.
- ETA is estimated using an assumed average speed of 15 km/h and may differ from actual delivery time.
- GPS accuracy depends on the device and browser location permissions.
- The admin functionality is currently limited and does not include a complete admin dashboard.

---

## Conclusion

UniMart demonstrates the integration of a MERN stack application with authentication, role-based access, order management, mapping services, and real-time communication.

Building this application provided practical experience in connecting frontend and backend systems, managing application state, working with MongoDB, and implementing real-time features using Socket.IO.
