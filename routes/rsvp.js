const express = require('express');
const router = express.Router();
const Rsvp = require('../models/Rsvp');

// POST /api/rsvp -> enregistrer une réponse d'invité (public, utilisé par le formulaire)
router.post('/', async (req, res) => {
  try {
    const { name, attending, guests, days, message } = req.body;

    if (!name || !attending) {
      return res.status(400).json({ error: "Le nom et la présence sont requis." });
    }

    const rsvp = new Rsvp({ name, attending, guests, days, message });
    await rsvp.save();

    res.status(201).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur, réessayez." });
  }
});

// GET /api/rsvp -> liste de toutes les réponses (protégé par clé admin)
router.get('/', async (req, res) => {
  const adminKey = req.headers['x-admin-key'];

  if (!adminKey || adminKey !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: "Non autorisé." });
  }

  try {
    const rsvps = await Rsvp.find().sort({ submittedAt: -1 });
    res.json(rsvps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur." });
  }
});

module.exports = router;
