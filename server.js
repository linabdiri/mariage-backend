require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const rsvpRoutes = require('./routes/rsvp');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/rsvp', rsvpRoutes);

app.get('/', (req, res) => {
  res.send('API Mariage Fedi & Nourhene - en ligne');
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connecté à MongoDB');
    app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));
  })
  .catch(err => {
    console.error('Erreur de connexion MongoDB :', err.message);
    process.exit(1);
  });
