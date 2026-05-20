const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3002;
const SERVICE_NAME = process.env.SERVICE_NAME || "product-service";

const products = [
  { id: 1, name: "Laptop", price: 1200, stock: 10 },
  { id: 2, name: "Phone", price: 700, stock: 20 },
  { id: 3, name: "Headphones", price: 100, stock: 50 }
];

app.get("/", (req, res) => {
  res.json({
    service: SERVICE_NAME,
    message: "Product Service is running"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: SERVICE_NAME });
});

app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`${SERVICE_NAME} running on port ${PORT}`);
});