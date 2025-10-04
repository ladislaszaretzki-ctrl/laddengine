// Éditeur de jeu Node.js avec onglet AI (coming soon)
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'static')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'editor.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Éditeur de jeu lancé sur http://localhost:${PORT}`);
});
