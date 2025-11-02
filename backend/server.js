const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');
const app = express();
app.use(cors());
app.use(express.json());
const PUBLIC_DIR = path.join(__dirname, 'public');
app.use('/', express.static(PUBLIC_DIR, { index: false }));
app.get('/api/config', (req, res) => {
  const cfgPath = path.join(PUBLIC_DIR, 'config.json');
  if (!fs.existsSync(cfgPath)) return res.status(404).json({ error: 'config not found' });
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  res.json(cfg);
});
app.get('*', (req, res) => {
  const indexPath = path.join(PUBLIC_DIR, 'index.html');
  if (fs.existsSync(indexPath)) return res.sendFile(indexPath);
  res.status(404).send('Not found');
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on ${PORT}`));
