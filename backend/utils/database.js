const mongoose = require('mongoose');

let isConnected = false;

const connectToDB = async () => {
  mongoose.set('strictQuery', true);
  if(isConnected) {
    console.log('MongoDB is already connected');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "live_poll_system",
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })

    isConnected = true;

    console.log('MongoDB connected');
  } catch (error) {
    isConnected = false;
    console.error('MongoDB connection failed:', error.message);
  }
}

const isDBConnected = () => isConnected && mongoose.connection.readyState === 1;

module.exports = {
  connectToDB,
  isDBConnected,
};
