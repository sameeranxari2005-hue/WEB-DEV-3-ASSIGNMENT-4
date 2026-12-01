
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);

async function connectDB() {
    try {
        await client.connect();

        console.log("MongoDB Connected Successfully!");

        return client.db("secure_connect");

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        throw error;
    }
}

module.exports = connectDB;
