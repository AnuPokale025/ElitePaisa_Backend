
const express = require("express");
const app = express();

const connectdb = require("./src/dbconnection/db");
const route = require("./src/routes/route");
const cors = require("cors");

// ===============================
// CORS Configuration
// ===============================

const allowedOrigins = [
  "http://localhost:5173",
  "https://elite-paisa-tau.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests without an origin
      // (Postman, mobile apps, server-to-server requests, etc.)
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// ===============================
// Body Parser Middleware
// ===============================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// Database Connection
// ===============================

connectdb();

// ===============================
// Routes
// ===============================

app.use("/", route);

// ===============================
// Server
// ===============================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
