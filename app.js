const express = require("express");
const dotenv = require("dotenv");
const db = require("./config/db");

dotenv.config();

const app = express();
const profileRoutes = require("./routes/profileRoutes");
app.use(express.json());
app.use("/api/profiles", profileRoutes);
app.get("/", (req, res) => {
  res.json({
    message: "GitHub Profile Analyzer API Running"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});