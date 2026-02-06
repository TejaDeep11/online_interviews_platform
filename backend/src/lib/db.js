import mongoose from 'mongoose';

import {ENV} from './env.js';

export const connectDB = async () => {
  try {
    if (!ENV.DB_URL) {
      throw new Error('DB_URL is missing in .env');
    }
    console.log("Trying to connect to DB:", ENV.DB_URL);
    const conn = await mongoose.connect(ENV.DB_URL)
    console.log(`MongoDB Connected: ${conn.connection.host}`)
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1); // 0  for success, 1 for failure
    }
}