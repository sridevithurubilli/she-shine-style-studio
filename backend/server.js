const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "sridevi@155",
  database: "sheshine_db"
});

db.connect((err) => {
  if (err) {
    console.log("Connection Failed:", err);
  } else {
    console.log("MySQL Connected");
  }
});

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

// GET PRODUCTS
app.get("/products", (req, res) => {
    console.log("products API called");
  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

// CONTACT FORM
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  const sql =
    "INSERT INTO contact_messages(name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: err });
    }

    res.json({ message: "Saved Successfully" });
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});