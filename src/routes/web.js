const express = require("express");
const router = express.Router();
const { home, showWeather } = require("../controllers/webController");

router.get("/", home);
router.get("/weather", showWeather);

module.exports = router;