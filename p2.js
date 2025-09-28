const express = require("express");
const app = express();
const port = 3000;

// Middleware to parse JSON body
app.use(express.json());

// In-memory collection of cards
let cards = [
  { id: 1, suit: "Hearts", value: "Ace" },
  { id: 2, suit: "Spades", value: "King" },
  { id: 3, suit: "Diamonds", value: "10" }
];
let nextId = 4;

// ✅ GET all cards
app.get("/cards", (req, res) => {
  res.json(cards);
});

// ✅ GET a specific card by ID
app.get("/cards/:id", (req, res) => {
  const cardId = parseInt(req.params.id);
  const card = cards.find(c => c.id === cardId);
  if (card) {
    res.json(card);
  } else {
    res.status(404).json({ message: "Card not found" });
  }
});

// ✅ POST (Add) a new card
app.post("/cards", (req, res) => {
  const { suit, value } = req.body;
  if (!suit || !value) {
    return res.status(400).json({ message: "Suit and value are required" });
  }
  const newCard = { id: nextId++, suit, value };
  cards.push(newCard);
  res.status(201).json(newCard);
});

// ✅ DELETE a card by ID
app.delete("/cards/:id", (req, res) => {
  const cardId = parseInt(req.params.id);
  const index = cards.findIndex(c => c.id === cardId);
  if (index !== -1) {
    const removed = cards.splice(index, 1)[0];
    res.json({ message: "Card deleted", card: removed });
  } else {
    res.status(404).json({ message: "Card not found" });
  }
});

// ✅ Start server
app.listen(port, () => {
  console.log(`🎴 Card API server running at http://localhost:${port}`);
});
