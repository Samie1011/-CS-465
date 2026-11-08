/* GET travel page */
const travel = (req, res) => {
    res.render('travel', {
        title: 'Travlr Getaways',
        pageHeading: 'Travel'
    });
};

module.exports = { travel };
