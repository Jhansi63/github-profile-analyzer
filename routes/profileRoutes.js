const express = require("express");
const router = express.Router();

const {
  analyzeProfile,
  getAllProfiles,
  getProfileByUsername,
} = require("../controllers/profileController");

router.get("/", getAllProfiles);
router.get("/:username", getProfileByUsername);
router.post("/:username", analyzeProfile);

module.exports = router;