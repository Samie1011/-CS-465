const express = require('express');
const router = express.Router();
const ctrlTravel = require('../controllers/traveler');

/* GET travel page */
router.get('/', ctrlTravel.travel);

module.exports = router;
