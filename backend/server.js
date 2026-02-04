const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

//connect mongo
connectDB();

//Routes
const studentRoutes = require("./routers/studentRoutes");
app.use("/api/students", studentRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
})