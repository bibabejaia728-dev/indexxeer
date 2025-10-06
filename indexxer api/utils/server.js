const express = require('express');
const generateSignedUrl = require('./utils/generateUrl');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

app.get('/stream-url', (req, res) => {
  const url = generateSignedUrl();
  res.json({ url });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Backend lancé sur http://localhost:${PORT}`);
});
