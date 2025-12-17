const SensorData = require("../models/SensorData");
const dayjs = require("dayjs");
const { predictSBS } = require("../services/sbsPredictor");

exports.getRawData = async (req, res) => {
  try {
    const data = await SensorData.find().sort({ _id: -1 }).limit(500);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getVisualizationData = async (req, res) => {
  try {
    const data = await SensorData.find();
    const parsed = data.map(d => ({
      temperature: d.temperature,
      humidity: d.humidity,
      time: dayjs(d.timestamp, "DD/MM/YYYY HH:mm:ss").toISOString()
    }));
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStatistics = async (req, res) => {
  try {
    const data = await SensorData.find();
    const temps = data.map(d => d.temperature);
    const hums = data.map(d => d.humidity);

    const stats = {
      temperature: {
        avg: temps.reduce((a, b) => a + b, 0) / temps.length,
        min: Math.min(...temps),
        max: Math.max(...temps)
      },
      humidity: {
        avg: hums.reduce((a, b) => a + b, 0) / hums.length,
        min: Math.min(...hums),
        max: Math.max(...hums)
      }
    };
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSBSRisk = async (req, res) => {
  try {
    const latest = await SensorData.findOne().sort({ _id: -1 });
    if (!latest) return res.json({ risk: "NO DATA" });

    const risk = predictSBS(latest.temperature, latest.humidity);

    res.json({
      temperature: latest.temperature,
      humidity: latest.humidity,
      risk
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
