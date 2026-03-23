const express = require("express");
const app = express();
app.use(express.json());

let balance = 45000;
let transactions = [];

app.get("/balance", (req, res) => {
  res.json({ balance });
});

app.post("/deposit", (req, res) => {
  const { amount } = req.body;
  balance += amount;
  transactions.push({ type: "deposit", amount });
  res.json({ balance });
});

app.post("/withdraw", (req, res) => {
  const { amount } = req.body;
  balance -= amount;
  transactions.push({ type: "withdraw", amount });
  res.json({ balance });
});

app.get("/transactions", (req, res) => {
  res.json(transactions);
});

app.listen(5000, () => console.log("Server running"));