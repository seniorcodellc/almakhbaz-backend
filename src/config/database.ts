
import mongoose from 'mongoose';

async function connectToDatabase(){
  const dbUri = process.env.DB_URI;
  if (!dbUri) {
    throw new Error('DB_URI is not defined in environment variables');
  }

  await mongoose.connect(dbUri);
  console.log('Connected to MongoDB');
  mongoose.connection.on('error', (err) => {
    console.error('mongoose connection error:', err);
  });

}
export { connectToDatabase }; 
