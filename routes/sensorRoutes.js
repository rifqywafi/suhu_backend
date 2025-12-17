const express = require("express");
const router = express.Router();
const sensorController = require("../controllers/sensorController");

router.get("/raw", sensorController.getRawData);
router.get("/visualization", sensorController.getVisualizationData);
router.get("/stats", sensorController.getStatistics);
router.get("/sbs-risk", sensorController.getSBSRisk);

module.exports = router;
