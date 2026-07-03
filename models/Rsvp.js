const mongoose = require('mongoose');

const rsvpSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  attending: { type: String, enum: ['oui', 'non'], required: true },
  guests: { type: String, default: '1' },
  days: { type: String, default: 'tous' },
  message: { type: String, default: '' },
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Rsvp', rsvpSchema);
