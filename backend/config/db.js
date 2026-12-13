
import mongoose from 'mongoose';

const DBconnection = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URI);

    console.log('MongoDB connected successfully');

  } catch (error) {
    console.log('MongoDB Connection Error:', error.message);
    throw error;
  }
};

export default DBconnection;
