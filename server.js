const express = require('express');
const app = express();
const PORT = 3000;

// Middleware (to parse JSON requests)
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.send('Hello, Express Server is Running 🚀');
});

// Example POST route
app.post('/data', (req, res) => {
  const { name } = req.body;
  res.send(`Hello, ${name}! Your data is received ✅`);
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
