const express = require("express");
const router = express.Router();
const { shortenUrl, redirectUrl } = require("../controllers/url.controller.js");

router.post("/shorten", shortenUrl);
router.get("/:shortCode", redirectUrl);

module.exports = router;
