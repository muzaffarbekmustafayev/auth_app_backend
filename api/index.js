const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("../config/db");

dotenv.config();

const app = express();

// MongoDB (Atlas)
connectDB();

// CORS – hozircha OCHIQ (test + prod muammosiz)
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Preflight uchun
app.options("*", cors());

app.use(express.json());

app.use("/api/auth", require("../routes/auth.routes"));
app.use("/api/admin", require("../routes/admin.routes"));

// ❌ app.listen YO‘Q
module.exports = app;
