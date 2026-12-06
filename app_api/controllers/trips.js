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

 // POST - Add a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const newTrip = await Trip.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        return res.status(201).json(newTrip);

    } catch (err) {
        console.error('Error adding trip:', err);

        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Trip code already exists'
            });
        }

        if (err.name === 'ValidationError' ||
            err.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid trip information'
            });
        }

        return res.status(500).json({
            message: 'Unable to add trip'
        });
    }
};

 // PUT - Update an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const updatedTrip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTrip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(updatedTrip);

    } catch (err) {
        console.error('Error updating trip:', err);

        if (err.name === 'ValidationError' ||
            err.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid trip information'
            });
        }

        return res.status(500).json({
            message: 'Unable to update trip'
        });
    }
};

 // DELETE - Remove an existing trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const deletedTrip = await Trip.findOneAndDelete({
            code: req.params.tripCode
        });

        if (!deletedTrip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json({
            message: 'Trip deleted successfully',
            trip: deletedTrip
        });

    } catch (err) {
        console.error('Error deleting trip:', err);

        return res.status(500).json({
            message: 'Unable to delete trip'
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};
