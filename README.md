# 🛒 UniMart – Grocery Delivery & Real-Time Tracking Platform

UniMart is a full-stack grocery delivery application built using the MERN stack. It provides customers with an easy way to browse groceries, place orders, and track deliveries in real time. It also provides a dedicated delivery partner portal to manage delivery requests and update order statuses.

The project focuses on implementing practical full-stack concepts, including authentication, role-based access, REST APIs, database management, and real-time communication using Socket.IO.

---

## 1. Features & Functionality

### Customer Portal
- User registration and login.
- Browse grocery products across multiple categories.
- Search and filter products.
- Add products to the cart and update quantities.
- Persistent cart data using local storage.
- Place orders by providing delivery details.
- View order history and order status.
- Track delivery partners in real time on an interactive map.
- View estimated delivery time and delivery route.
- Add ratings and reviews after order completion.
- Switch between light and dark themes.

### Delivery Partner Portal
- Delivery partner registration and login.
- Switch between online and offline availability.
- Receive delivery requests in real time.
- Accept or reject delivery requests.
- Update order status when starting and completing deliveries.
- Share live GPS location with customers.
- Navigate to the delivery destination using Google Maps.

### Additional Features
- Role-based access for customers, delivery partners, and administrators.
- Real-time order updates using Socket.IO.
- Interactive maps using Leaflet and OpenStreetMap.
- Responsive user interface.
- Order status timeline.

---

## 2. Technologies Used

### Frontend
- React.js 19
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router
- Axios
- Socket.IO Client
- Leaflet
- OpenStreetMap
- Three.js
- React Three Fiber
- React Icons

### Backend
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- Socket.IO
- JSON Web Tokens (JWT)
- bcrypt
- Cookie Parser
- CORS

---

## 3. Application Architecture

UniMart follows a client-server architecture.

**Frontend:** The React application handles the user interface, navigation, authentication state, cart management, and real-time tracking interface.

**Backend:** The Node.js and Express.js server handles API requests, authentication, authorization, business logic, and database operations.

**Database:** MongoDB stores user, order, and review information using Mongoose models.

### Main Database Models

- **User:** Stores customer and delivery partner information, credentials, roles, and availability.
- **Order:** Stores order details, products, delivery information, assigned delivery partner, and order status.
- **Review:** Stores customer ratings and feedback for completed orders.

### Order Lifecycle

An order follows the following status flow:

`Pending → Processed → Shipped → Delivered`

Orders can also be cancelled where applicable.

---

## 4. Authentication & Security

The application implements authentication and role-based authorization.

- Passwords are hashed using bcrypt before being stored.
- JWT-based authentication is used for access and refresh tokens.
- HTTP-only cookies are used for token handling.
- Protected routes restrict access to authenticated users.
- Role-based access control distinguishes between customers, delivery partners, and administrators.
- Backend authorization checks help ensure users can access only the resources permitted for their roles.

---

## 5. Real-Time Communication

Socket.IO is used to support real-time communication between customers, delivery partners, and the backend.

The main real-time functionality includes:

- Sending delivery requests to available delivery partners.
- Updating customers when an order is assigned.
- Sharing delivery partner location updates.
- Displaying the delivery partner's movement on the customer's tracking map.
- Updating order information without requiring a page refresh.

The application uses Socket.IO for real-time updates and REST APIs as a fallback for certain operations.

### Live Delivery Tracking

The tracking functionality uses:

- **Leaflet:** Interactive map rendering.
- **OpenStreetMap:** Map tiles.
- **OSRM:** Route calculation.
- **Browser Geolocation API:** Delivery partner location.
- **Socket.IO:** Real-time location communication.

The estimated delivery time is calculated using an assumed average speed, so the displayed ETA is indicative rather than a guaranteed arrival time.

---

## 6. Order Management

The order management workflow connects customers and delivery partners.

1. Customers browse products and add them to their cart.
2. Customers proceed to checkout and provide delivery details.
3. The backend creates an order and stores it in MongoDB.
4. Available delivery partners receive delivery requests.
5. A delivery partner can accept or reject the request.
6. The assigned partner starts the delivery and shares location updates.
7. Customers track the delivery through the live map.
8. The delivery partner marks the order as delivered.
9. Customers can submit a rating and review.

---

## 7. Setup & Installation

Follow these steps to run UniMart locally.

### Prerequisites

- Node.js and npm
- MongoDB
- Git

### Step 1: Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd UniMart
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=your_access_token_expiry

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=your_refresh_token_expiry

CORS_ORIGIN=your_frontend_origin
```

Start the backend:

```bash
npm run dev
```

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at the local URL provided by Vite in the terminal.

**Note:** Update the environment variable names, folder names, and commands if they differ in your repository. Never commit your actual `.env` file or secret keys.

---

## 8. Screenshots & Project Demonstration

The project walkthrough presentation contains the application screens and feature demonstrations.

📊 **[View UniMart Project Walkthrough](https://docs.google.com/presentation/d/13RWOil75d05dcBAcmIm-ugz7VPGeswO0AjfJSRK29u0/edit?usp=sharing)**

🎥 **[Watch Project Demo](https://drive.google.com/file/d/1FgosxoGGtodRH61HICTtwaYmq-Uw23Pf/view?usp=sharing)**

---

## 9. AI Development Experience – Code0

Code0, the VS Code extension, was used as a supporting development tool to explore implementation approaches and understand different parts of the application.

### Activities

**1. Exploring Map Integration**

Used Code0 to explore how map functionality could be integrated into the application. This helped me understand the role of Leaflet, map providers, browser geolocation, and how routes could be displayed on an interactive map.

**2. Understanding Real-Time Tracking**

Explored how Socket.IO could support communication between customers and delivery partners, particularly for sharing live location updates and reflecting delivery progress without refreshing the page.

**3. Exploring Frontend and Backend Integration**

Used Code0 to understand aspects of frontend-backend integration, including API communication, request-response flow, and how backend data could be reflected in the frontend.

### Independent Verification

The suggestions and explanations were reviewed against the actual project implementation. I examined the relevant components, API routes, and application flow and tested the implemented functionality to understand how the features worked.

Code0 was used as a supporting tool; the final implementation and understanding of the project were independently reviewed.

---

## 10. Testing & Known Limitations

The main application workflows were tested manually, including:

- User registration and login.
- Protected routes and role-based access.
- Product browsing and cart operations.
- Order placement and order status updates.
- Delivery partner availability and order assignment.
- Real-time location updates and map tracking.
- Customer order history and reviews.

### Known Limitations

- Product data is currently maintained on the frontend rather than through a complete product management backend.
- Cash on Delivery is the currently implemented payment method.
- Estimated delivery time uses an assumed average delivery speed.
- The administrator dashboard is not fully implemented.
- Live tracking depends on browser geolocation permissions and location availability.

---

## Conclusion

UniMart demonstrates the development of a full-stack grocery delivery platform using the MERN stack. The project combines authentication, role-based access, database operations, order management, and real-time delivery tracking into one application.

Building this project provided practical experience in connecting frontend and backend systems, designing application workflows, managing data, and implementing real-time features.
