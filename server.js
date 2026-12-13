const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

let confessions = [];

app.post('/confess', (req, res) => {
  const { message, category } = req.body;
  if(!message) return res.json({ error: 'EMPTY' });
  confessions.push({ message, category, time: new Date().toISOString() });
  console.log('NEW CONFESSION:', category, message);
  res.json({ success: true });
});

app.get('/admin-confessions', (req, res) => {
  res.json(confessions);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Confessions running on', PORT));
