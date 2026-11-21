const mongoose = require('./db');
const Trip = require('./travlr');
const trips = require('../../data/trips.json');

async function seedDatabase() {
    try {
        // Wait until MongoDB is connected
        await mongoose.connection.asPromise();

        // Clear existing sample trips
        await Trip.deleteMany({});

        // Insert trip information
        const results = await Trip.insertMany(trips);

        console.log(`Successfully seeded ${results.length} trips`);
    } catch (err) {
        console.error('Database seeding failed:', err);
        process.exitCode = 1;
    } finally {
        // Close the database connection
        await mongoose.disconnect();
    }
}

seedDatabase();
