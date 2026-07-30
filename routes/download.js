const express = require("express");
const router = express.Router();

const downloadController = require("../controllers/downloadController");

router.get("/", downloadController.home);

router.post("/download", downloadController.download);

module.exports = router;
