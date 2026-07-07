// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/clinikx');
//     console.log('MongoDB connected');
//   } catch (err) {
//     console.error('MongoDB connection error:', err.message);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;
import mongoose from "mongoose";

const ConnectDB = async () => {

    mongoose.connection.on('connected' , () => console.log("Database Connected"));
    await mongoose.connect(process.env.MONGO_URL);

}

export default ConnectDB;


