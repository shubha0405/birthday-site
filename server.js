const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Quotes data
const quotes = [
  { id: 1, text: "She is clothed in strength and dignity, and she laughs without fear of the future.", author: "Proverbs 31:25", category: "strength" },
  { id: 2, text: "The woman who follows the crowd will usually go no further than the crowd. The woman who walks alone is likely to find herself in places no one has ever been.", author: "Albert Einstein", category: "courage" },
  { id: 3, text: "You are more powerful than you know; you are beautiful just as you are.", author: "Melissa Etheridge", category: "beauty" },
  { id: 4, text: "A dream doesn't become reality through magic; it takes sweat, determination and hard work.", author: "Colin Powell", category: "dreams" },
  { id: 5, text: "The most courageous act is still to think for yourself. Aloud.", author: "Coco Chanel", category: "courage" },
  { id: 6, text: "She remembered who she was and the game changed.", author: "Lalah Delia", category: "strength" },
  { id: 7, text: "There is no limit to what we, as women, can accomplish.", author: "Michelle Obama", category: "success" },
  { id: 8, text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis", category: "dreams" },
  { id: 9, text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "success" },
  { id: 10, text: "In the middle of difficulty lies opportunity. Your best chapters are still unwritten.", author: "Albert Einstein", category: "hope" },
  { id: 11, text: "Happiness is not something ready-made. It comes from your own actions.", author: "Dalai Lama", category: "happiness" },
  { id: 12, text: "You have within you right now, everything you need to deal with whatever the world can throw at you.", author: "Brian Tracy", category: "strength" }
];

// Surprise messages
const surpriseMessages = [
  "The world is so much brighter with you in it! ✨",
  "Your smile has the power to light up the darkest room 🌟",
  "Every great story needs a hero — yours is just beginning! 🦋",
  "You carry galaxies in your eyes and stars in your heart 💫",
  "The best is truly yet to come for you, Swathi! 🌸",
  "Dream big, shine bright, live boldly! 🎆",
  "You are rare, radiant, and absolutely remarkable! 💎",
  "May every sunrise remind you of your boundless potential! 🌅"
];

// API Routes
app.get('/api/quotes', (req, res) => {
  const { category } = req.query;
  if (category && category !== 'all') {
    return res.json(quotes.filter(q => q.category === category));
  }
  res.json(quotes);
});

app.get('/api/surprise', (req, res) => {
  const random = surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
  res.json({ message: random });
});

// Wishes form
const wishes = [];
app.post('/api/wishes', (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) return res.status(400).json({ error: 'Name and message required' });
  const wish = { id: Date.now(), name, message, timestamp: new Date().toISOString() };
  wishes.push(wish);
  res.json({ success: true, wish });
});

app.get('/api/wishes', (req, res) => {
  res.json(wishes);
});

// Serve all pages
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🎂 Birthday site running at http://localhost:${PORT}`);
});