
import mongoose from 'mongoose';
import { printGreen, printRed } from '../shared/utils/printColors.js';


async function connectToDatabase(dbUri: string|undefined): Promise<void> {
  if (!dbUri) {
    throw new Error('Missing MongoDB connection URI');
  }

  mongoose.connection.on('error', (err) => {
    printRed("Database", `mongoose connection error: ${err}`);
  });

  mongoose.connection.on('disconnected', () => {
    printRed("Database", 'MongoDB disconnected');
  });

  mongoose.connection.on('reconnected', () => {
    printGreen("Database", 'MongoDB reconnected');
  });

  await mongoose.connect(dbUri);
  printGreen("Database", 'Connected to MongoDB');
}

export default connectToDatabase; 
