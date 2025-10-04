require("dotenv").config();
const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        console.log("Connecting to MongoDB...");
        if (!process.env.MONGO_URI) {
            console.warn('MONGO_URI not defined in environment - skipping DB connection (dev mode)');
            return;
        }
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Database connection error:", error.message);
        // don't exit the process in dev when DB fails; allow other routes (like contact) to work
        // process.exit(1);
    }
};

module.exports = connectDb;
/**amina
 * 
 */