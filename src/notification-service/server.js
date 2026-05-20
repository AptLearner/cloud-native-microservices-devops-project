const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3004;
const SERVICE_NAME = process.env.SERVICE_NAME || "notification-service";

app.get("/", (req, res) => {
  res.json({
    service: SERVICE_NAME,
    message: "Notification Service is running"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: SERVICE_NAME });
});

app.post("/notify", (req, res) => {
  res.json({
    message: "Notification sent successfully"
  });
});

app.listen(PORT, () => {
  console.log(`${SERVICE_NAME} running on port ${PORT}`);
});