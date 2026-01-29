import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    console.log('🔍 Connecting to MongoDB Atlas...');
    
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }
    
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000, // Increase timeout for Atlas
      socketTimeoutMS: 45000, // Keep socket alive for 45 seconds
    });
    
    console.log(`✅ MongoDB Atlas Connected: ${conn.connection.host}`);
    console.log(`📁 Database: ${conn.connection.name}`);
    
    // Check if we're connected to Atlas
    const isAtlas = conn.connection.host.includes('.mongodb.net');
    console.log(`🌐 Connection type: ${isAtlas ? 'MongoDB Atlas (Cloud)' : 'Local MongoDB'}`);
    
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB Atlas: ${error.message}`);
    console.log('\n💡 Troubleshooting Atlas connection:');
    console.log('1. Check your password in MONGODB_URI');
    console.log('2. Make sure your IP is whitelisted in Atlas:');
    console.log('   - Go to Atlas Dashboard → Network Access → Add IP Address');
    console.log('   - Click "Add Current IP Address" or use 0.0.0.0/0 (allow all)');
    console.log('3. Verify your cluster is running in Atlas');
    console.log('4. Check connection string format:');
    console.log('   mongodb+srv://username:password@cluster0.xxx.mongodb.net/dbname');
    
    process.exit(1);
  }
};

mongoose.connection.on('connected', () => {
  console.log('✅ MongoDB connection established');
});

mongoose.connection.on('error', (err) => {
  console.error(`❌ MongoDB connection error: ${err.message}`);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB connection disconnected');
});

// Handle app termination
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('⚠️ MongoDB connection closed through app termination');
  process.exit(0);
});

export default connectDB;