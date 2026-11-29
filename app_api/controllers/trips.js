const Trip = require('../models/travlr');

// GET all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});

        return res.status(200).json(trips);
    } catch (err) {
        console.error('Error retrieving trips:', err);

        return res.status(500).json({
            message: 'Unable to retrieve trips'
        });
    }
};

/* GET a single trip by code */
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);

    } catch (err) {
        console.error('Error retrieving trip:', err);

        return res.status(500).json({
            message: 'Unable to retrieve trip'
        });
    }
};

module.exports = { tripsList, tripsFindByCode };
