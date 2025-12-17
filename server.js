require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const SensorData = require("./models/SensorData");
const sensorRoutes = require("./routes/sensorRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    family: 4,
    directConnection: true,      // Bypass the complex replica set discovery
    serverSelectionTimeoutMS: 5000
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/sensor", sensorRoutes);

// Test DB connection
app.get("/test-db", async (req, res) => {
  try {
    const count = await SensorData.countDocuments();
    res.json({ total: count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
