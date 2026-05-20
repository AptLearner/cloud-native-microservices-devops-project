const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3003;
const SERVICE_NAME = process.env.SERVICE_NAME || "order-service";

app.get("/", (req, res) => {
  res.json({
    service: SERVICE_NAME,
    message: "Order Service is running"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: SERVICE_NAME });
});

app.post("/orders", (req, res) => {
  res.json({
    orderId: Math.floor(Math.random() * 10000),
    status: "created",
    message: "Order placed successfully"
  });
});

app.listen(PORT, () => {
  console.log(`${SERVICE_NAME} running on port ${PORT}`);
});