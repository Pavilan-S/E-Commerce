Sure! Here's a **full README** for your MERN-based Order Manager project with MongoDB using nanoid for `_id`. You can adjust it as needed:

---

# Order Manager MERN App

A simple **MERN stack application** for managing products and orders. Users can browse products, place orders, view their order history, and cancel orders.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Installation](#installation)
5. [Backend API](#backend-api)
6. [Frontend](#frontend)
7. [Notes](#notes)
8. [License](#license)

---

## Features

* User signup and login
* Browse products with pagination
* Search products by name
* Place orders
* View orders by user
* Cancel orders
* Auto-generated `_id` using **nanoid**

---

## Tech Stack

* **Frontend**: React, React Router
* **Backend**: Node.js, Express.js
* **Database**: MongoDB (native driver)
* **Unique IDs**: nanoid

---

## Project Structure

```
OrderManagerMERN/
├─ backend/
│  ├─ services/
│  │  ├─ login.js
│  │  ├─ signup.js
│  │  ├─ products.js
│  │  └─ orders.js
│  ├─ db.js
│  └─ server.js
├─ frontend/
│  ├─ src/
│  │  ├─ components/
│  │  │  ├─ DashBoard.jsx
│  │  │  ├─ Footer.jsx
│  │  │  ├─ Header.jsx
│  │  │  ├─ Login.jsx
│  │  │  ├─ LoginOptions.jsx
│  │  │  ├─ NavMenu.jsx
│  │  │  ├─ Orders.jsx
│  │  │  ├─ Product.jsx
│  │  │  └─ Signup.jsx
│  │  ├─ App.jsx
│  │  └─ main.jsx
├─ package.json
└─ README.md

```

---

## Installation

### Backend

1. Go to backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install express mongodb cors nanoid
```

3. Run the server:

```bash
node server.js
# or with nodemon
nodemon server.js
```

### Frontend

1. Go to frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install react react-dom react-router-dom
```

3. Run the frontend:

```bash
npm start
```

4. Open in browser: `http://localhost:3000`

---

## Backend API

### Products

* **GET /products?page=\&limit=\&search=**
  Fetch products with pagination and optional search

* **GET /products/\:id**
  Fetch single product by `_id`

### Orders

* **POST /orders**
  Place an order

* **GET /orders?userId=**
  Fetch orders for a specific user

* **DELETE /orders/\:id**
  Cancel an order by `_id`

### Users

* **POST /signup**
  Create a new user

* **POST /login**
  Login and get user info

---

## Frontend

* **DashBoard.jsx**: Shows paginated products, search, and navigation to product detail
* **Product.jsx**: Displays product info, order quantity, and place order
* **Orders.jsx**: Shows all user orders, allows deletion

---

## Notes

* `_id` for both products and orders is generated with **nanoid** (length: 4, characters: `[A-Za-z0-9]`)
* Backend uses **native MongoDB driver**, no Mongoose
* Intersection Observer is used for infinite scroll in Dashboard
* Orders are linked to a user via `userId` stored in **localStorage**