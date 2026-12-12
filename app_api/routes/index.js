
const express = require('express');
const router = express.Router();

const ctrlTrips = require('../controllers/trips');
const ctrlAuth = require('../controllers/authentication');
const requireAuth = require('../middleware/authentication');

// Trip collection
router.route('/trips')
  .get(ctrlTrips.tripsList)
  .post(requireAuth, ctrlTrips.tripsAddTrip);

// Individual trip
router.route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode)
  .put(requireAuth, ctrlTrips.tripsUpdateTrip)
  .delete(requireAuth, ctrlTrips.tripsDeleteTrip);

// Administrator login
router.post('/login', ctrlAuth.login);

module.exports = router;
