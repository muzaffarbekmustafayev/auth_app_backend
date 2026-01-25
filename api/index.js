const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("../config/db");

dotenv.config();

const app = express();
connectDB();

/**
 * TO‘G‘RI CORS (credentials YO‘Q, wildcard BOR)
 */
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 🔑 Preflight uchun majburiy
app.options("*", cors());

app.use(express.json());

app.use("/api/auth", require("../routes/auth.routes"));
app.use("/api/admin", require("../routes/admin.routes"));

module.exports = app;
