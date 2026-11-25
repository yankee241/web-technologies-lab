const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok' });
});

function convertTemp(value, from, to) {
  let celsius;
  if (from === 'C') celsius = value;
  else if (from === 'F') celsius = ((value - 32) * 5) / 9;
  else if (from === 'K') celsius = value - 273.15;

  if (to === 'C') return celsius;
  if (to === 'F') return (celsius * 9) / 5 + 32;
  if (to === 'K') return celsius + 273.15;
}

app.get('/api/temp', (req, res) => {
  const rawValue = req.query.value;
  const from = req.query.from;
  const to = req.query.to;

  const validUnits = ['C', 'F', 'K'];
  const numValue = Number(rawValue);

  if (
    typeof rawValue !== 'string' ||
    rawValue.trim() === '' ||
    Number.isNaN(numValue) ||
    !Number.isFinite(numValue) ||
    !validUnits.includes(from) ||
    !validUnits.includes(to)
  ) {
    return res.status(400).json({ error: 'Invalid parameters' });
  }

  const rawResult = convertTemp(numValue, from, to);
  const result = Number(rawResult.toFixed(2));

  res.json({
    value: numValue,
    from,
    to,
    result
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});