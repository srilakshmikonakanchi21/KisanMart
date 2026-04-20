const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123", // 👈 your MySQL password
  database: "kisan_shop"
});

db.connect(err => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("✅ MySQL Connected");
});

// 📦 GET products
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// ➕ ADD product
app.post("/products", (req, res) => {
  const { name, crop, price, image } = req.body;

  db.query(
    "INSERT INTO products (name, crop, price, image) VALUES (?, ?, ?, ?)",
    [name, crop, price, image],
    () => {
      res.json({ message: "Product added" });
    }
  );
});

// 👤 LOGIN
app.post("/login", (req, res) => {
  const { name } = req.body;

  db.query(
    "INSERT INTO farmers (name) VALUES (?)",
    [name],
    (err, result) => {
      res.json({ farmerId: result.insertId, name });
    }
  );
});

// 🛒 CHECKOUT
app.post("/checkout", (req, res) => {
  const { farmer_id, total } = req.body;

  db.query(
    "INSERT INTO orders (farmer_id, total) VALUES (?, ?)",
    [farmer_id, total],
    () => {
      res.json({ message: "Order placed" });
    }
  );
});

// 🚀 Start server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});