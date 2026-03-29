const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    const configuredMongoUri = process.env.MONGODB_URI?.trim();
    const shouldUseConfiguredMongo =
      process.env.USE_LOCAL_MONGODB === 'true' ||
      process.env.USE_CONFIGURED_MONGODB === 'true';

    // In production, require configured connection string.
    if (process.env.NODE_ENV === 'production') {
      if (!configuredMongoUri) {
        throw new Error('MONGODB_URI must be set in production');
      }

      console.log('Using configured MongoDB connection (production)');
      const conn = await mongoose.connect(configuredMongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    }

    // In development, prefer in-memory MongoDB unless the user explicitly opts into a local server.
    if (shouldUseConfiguredMongo && configuredMongoUri) {
      try {
        console.log('Trying configured MongoDB connection (development)');
        const conn = await mongoose.connect(configuredMongoUri, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
      } catch (connectError) {
        console.warn(`Configured MongoDB connection failed: ${connectError.message}`);
        console.warn('Falling back to in-memory MongoDB for development');
      }
    } else if (configuredMongoUri) {
      console.log('Skipping configured MongoDB connection in development');
      console.log('Set USE_LOCAL_MONGODB=true to use MONGODB_URI instead of the in-memory database');
    }

    const mongoServer = await MongoMemoryServer.create();
    const conn = await mongoose.connect(mongoServer.getUri(), {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Using in-memory MongoDB for development');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
