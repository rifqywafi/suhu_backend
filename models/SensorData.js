const mongoose = require("mongoose");

const SensorSchema = new mongoose.Schema(
  {
    temperature: Number,
    humidity: Number,
    timestamp: String
  },
  { collection: "sensor_data1" } // HARUS sama dengan collection di Atlas
);

module.exports = mongoose.model("SensorData", SensorSchema);
