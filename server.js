const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());

// DATA F1
const dataF1 = [
  { id: 1, nama: "Max Verstappen", tim: "Red Bull Racing", deskripsi: "Juara Dunia yang mendominasi lintasan dengan agresivitas dan kecepatan mobil RB yang luar biasa." },
  { id: 2, nama: "Lewis Hamilton", tim: "Scuderia Ferrari", deskripsi: "Legenda hidup F1 dengan 7 gelar Juara Dunia, pembalap ikonik asal Inggris." },
  { id: 3, nama: "Charles Leclerc", tim: "Scuderia Ferrari", deskripsi: "Pembalap muda berbakat dari Monako, andalan utama tim Kuda Jingkrak." },
  { id: 4, nama: "Lando Norris", tim: "McLaren", deskripsi: "Pembalap karismatik asal Inggris yang selalu konsisten mengancam barisan depan." }
];

app.get('/api/f1', (req, res) => {
  res.json(dataF1);
});

app.listen(port, () => {
  console.log(`Server Backend F1 sukses jalan di http://localhost:${port}`);
});