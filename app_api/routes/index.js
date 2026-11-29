const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');

// GET all trips
router.route('/trips')
    .get(ctrlTrips.tripsList);


 // GET one trip by its code
router.route('/trips/:tripCode')
    .get(ctrlTrips.tripsFindByCode);

module.exports = router;
