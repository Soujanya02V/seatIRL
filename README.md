# SeatIRL

 Link Fr : https://seatirl-m5oq.onrender.com/login

SeatIRL is a full-stack web application designed for real-time seat booking. It provides a seamless experience for users to view, select, and book seats for an event, complete with user authentication and a personal booking history. The backend is built with Node.js and Express, interacting with a MongoDB database, while the frontend is a modern React application powered by Vite.

## Features

*   **User Authentication:** Secure login, signup, and Google Sign-in functionality handled by Firebase Authentication.
*   **Real-time Seat Status:** View a grid of seats with their current status: available, booked, or temporarily locked during selection.
*   **Interactive Seat Selection:** Click on available seats to select them.
*   **Seat Locking:** When a user selects a seat, it is locked on the backend to prevent other users from selecting it simultaneously.
*   **Dynamic Pricing:** The total cost is calculated in real-time as seats are selected.
*   **Booking Confirmation:** A dedicated payment page summarizes the selection and allows users to confirm their booking.
*   **Booking History:** Users can view a list of all their past and current bookings.
*   **Cancellation & Refunds:** Users can cancel a confirmed booking, which updates the seat status back to 'available'.
*   **preventing race conditions :** by seat locking and expiry lock methods

## Tech Stack

*   **Frontend:**
    *   React
    *   Vite
    *   React Router
    *   Firebase
    *   React Context API
*   **Backend:**
    *   Node.js
    *   Express.js
    *   MongoDB with Mongoose
    *   CORS
    *   Dotenv

## Project Structure

The repository is organized into two main directories:

*   `frontend/`: Contains the React application, including pages for login, seat selection, payment, and user bookings. It uses the Context API for state management and interacts with the backend for data.
*   `backend/`: Contains the Node.js/Express server, Mongoose models for `Seat` and `Booking`, API routes, and database seeding scripts.

## Getting Started

To get a local copy up and running, follow these steps.

### Prerequisites

*   Node.js (v20.19.0 or later)
*   npm
*   MongoDB instance (local or a service like MongoDB Atlas)

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/soujanya02v/seatirl.git
    cd seatirl
    ```

2.  **Setup the Backend:**
    *   Navigate to the backend directory:
        ```sh
        cd backend
        ```
    *   Install NPM packages:
        ```sh
        npm install
        ```
    *   Create a `.env` file in the `backend` directory and add your MongoDB connection string:
        ```
        MONGO_URI="your_mongodb_connection_string"
        PORT=5000
        ```
    *   Seed the database with initial seat data. This will clear existing seats and create a new grid.
        ```sh
        node src/seedSeats.js
        ```
    *   Start the backend server:
        ```sh
        npm run dev
        ```
        The server will be running on `http://localhost:5000`.

3.  **Setup the Frontend:**
    *   In a new terminal, navigate to the frontend directory:
        ```sh
        cd frontend
        ```
    *   Install NPM packages:
        ```sh
        npm install
        ```
    *   Create a `.env` file in the `frontend` directory. Add your Firebase project configuration and the backend URI:
        ```
        VITE_BACKEND_URI="http://localhost:5000"

        VITE_FIREBASE_API_KEY="your_firebase_api_key"
        VITE_FIREBASE_AUTH_DOMAIN="your_firebase_auth_domain"
        VITE_FIREBASE_PROJECT_ID="your_firebase_project_id"
        VITE_FIREBASE_STORAGE_BUCKET="your_firebase_storage_bucket"
        VITE_FIREBASE_MESSAGING_SENDER_ID="your_firebase_messaging_sender_id"
        VITE_FIREBASE_APP_ID="your_firebase_app_id"
        ```
    *   Start the frontend development server:
        ```sh
        npm run dev
        ```
        The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## API Endpoints

The backend exposes the following RESTful API endpoints:

### Seat Routes

*   `GET /api/seats`
    *   **Description:** Fetches all seats from the database.
    *   **Response:** An array of seat objects.

*   `PATCH /api/seats/lock`
    *   **Description:** Changes a seat's status to "locked".
    *   **Request Body:** `{ "seatId": "A1" }`
    *   **Response:** The updated seat object.

### Booking Routes

*   `POST /api/bookings`
    *   **Description:** Creates a new booking with the selected seats for the authenticated user.
    *   **Request Body:** `{ "selectedSeats": ["A1", "A2"], "userId": "firebase_user_id" }`
    *   **Response:** The newly created booking object.

*   `GET /api/bookings/:userId`
    *   **Description:** Fetches all bookings for a specific user.
    *   **Response:** An array of booking objects for the user.

*   `PATCH /api/bookings/:id/refund`
    *   **Description:** Cancels a booking and updates the status of the associated seats back to "available".
    *   **URL Parameter:** `id` (Booking ID)
    *   **Response:** `{ "message": "Refund successful" }`
