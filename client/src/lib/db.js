import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    console.log("✅ Already connected to MongoDB");
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI,{bufferCommands: false}).then((mongoose)=>{
      console.log("✅ New connection to MongoDB");
      return mongoose;
    })
  }
   try {
     cached.conn = await cached.promise;
     console.log("✅ Successfully established connection to MongoDB");
   } catch (error) {
     console.error("❌ MongoDB connection error:", error);
     throw error;
   }
  return cached.conn;
}

export default connectDB;