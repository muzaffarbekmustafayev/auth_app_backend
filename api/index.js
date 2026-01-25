const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("../config/db");

dotenv.config();

const app = express();

connectDB();

/**
 * Ruxsat berilgan domenlar
 */
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://auth-app-frontend-git-main-muzaffarbekmustafayevs-projects.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Postman / server-to-server uchun
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS: ruxsat berilmagan domen"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/auth", require("../routes/auth.routes"));
app.use("/api/admin", require("../routes/admin.routes"));

module.exports = app;
