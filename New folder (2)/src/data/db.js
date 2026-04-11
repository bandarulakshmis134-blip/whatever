import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoUri = process.env.NODE_ENV === 'test' ? process.env.MONGODB_URI_TEST : process.env.MONGO_URI;
    await mongoose.connect(mongoUri);
    console.log(`MongoDB connected to ${mongoUri}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.connection.close();
  console.log('MongoDB disconnected');
};

export { connectDB, disconnectDB };