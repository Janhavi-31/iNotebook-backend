# iNotebook 📝

A full‑stack **MERN (MongoDB, Express, React, Node.js)** notes application with **JWT authentication**. Users can sign up, log in, and manage notes securely. Routes are protected on the frontend using **React Router v6**.

---

## 🚀 Features

* User authentication (Signup / Login)
* JWT‑based authorization
* Protected routes (only logged‑in users can access notes)
* Create, read, update, delete notes (CRUD)
* React Router v6 navigation
* Clean and simple UI

---

## 🛠 Tech Stack

### Frontend

* ReactJS
* Bootstrap

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)


## 🔐 Authentication Flow

1. User signs up or logs in
2. Backend returns a JWT token
3. Token is stored in `localStorage`
4. Protected routes check for token
5. Unauthorized users are redirected to `/login`





## 📌 Important Notes

* This project uses **React Router v6**
* `useNavigate()` is used instead of `useHistory()`
* Make sure MongoDB is running before starting backend



