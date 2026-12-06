
const Trip = require('../../app_api/models/travlr');

/* GET travel page */
const travel = async (req, res) => {
  try {
    const trips = await Trip.find({}).lean();

    res.render('travel', {
      title: 'Travlr Getaways',
      pageHeading: 'Travel',
      trips: trips
    });

  } catch (err) {
    console.error('Error loading travel page:', err);
    res.status(500).send('Unable to load trips');
  }
};

module.exports = { travel };
