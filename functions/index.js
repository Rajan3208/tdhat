const express = require("express");
const cors = require("cors");
const date = require("date-and-time");
const {onRequest} = require("firebase-functions/v2/https");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Firebase Time & Date API",
    status: "active",
    endpoints: [
      "GET / - API info",
      "GET /time - Get current time",
      "GET /date - Get current date",
    ],
  });
});

// Time endpoint
app.get("/time", (req, res) => {
  const now = new Date();
  const formattedTime = date.format(now, "HH:mm:ss [GMT]Z");
  res.json({time: formattedTime});
});

// Date endpoint
app.get("/date", (req, res) => {
  const now = new Date();
  const formattedDate = date.format(now, "YYYY-MM-DD");
  res.json({date: formattedDate});
});

// ✅ Export function for Firebase
exports.api = onRequest(app);
