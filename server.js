const express = require("express");
const app = express();

const connectdb = require("./src/dbconnection/db");
const route = require("./src/routes/route");
const cors = require("cors");

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database
connectdb();

// Routes
app.use("/", route);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});