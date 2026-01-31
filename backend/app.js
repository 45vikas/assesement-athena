const express = require("express");
const app = express();

app.use(express.json());

// routes
app.use("/api/auth", require("./routes/authRoute"));

app.get("/", (req, res) => {
  res.send("Backend is running");
});

module.exports = app;

