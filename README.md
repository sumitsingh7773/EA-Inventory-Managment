# Inventory Management System

Full-stack  EA Inventory Management System built with MERN Stack and Docker.

## Features

* User Authentication (Register/Login)
* JWT Protected Routes
* Add Product
* Edit Product
* Delete Product
* Search Products
* Inventory Dashboard
* Responsive UI
* Docker Support

## Tech Stack

Frontend:

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router

Backend:

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT

## Project Structure

```
Et-Inventory-System

frontend/
  src/
  components/
  pages/

backend/
  controllers/
  models/
  routes/
  config/

docker-compose.yml
```

## Setup

### Backend

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret
```

Run:

```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API

Auth:

```
POST /api/auth/register
POST /api/auth/login
```

Products:

```
GET    /api/products
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
```

## Docker

Build:

```bash
docker compose build
```

Run:

```bash
docker compose up
```

## Environment

Required:

```
PORT
MONGO_URI
JWT_SECRET
```

## Author

Sumit Kumar
