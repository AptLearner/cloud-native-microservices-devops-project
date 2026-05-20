const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const SERVICE_NAME = process.env.SERVICE_NAME || "user-service";

app.get("/", (req, res) => {
  res.json({
    service: SERVICE_NAME,
    message: "User Service is running",
    features: ["register", "login", "profile", "authentication"]
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: SERVICE_NAME });
});

app.post("/login", (req, res) => {
  res.json({
    message: "Login successful",
    token: "sample-jwt-token"
  });
});

app.listen(PORT, () => {
  console.log(`${SERVICE_NAME} running on port ${PORT}`);
});