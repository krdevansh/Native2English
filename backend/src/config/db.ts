import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI!);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Drop old unique indexes to prevent duplicate key violations with multiple profiles
    try {
      const db = conn.connection.db;
      if (db) {
        const existingIndexes = await db.collection('learningpaths').indexes().catch(() => []);
        if (existingIndexes.some(i => i.name === 'userId_1')) {
          await db.collection('learningpaths').dropIndex('userId_1');
        }
        const gamificationIndexes = await db.collection('gamifications').indexes().catch(() => []);
        if (gamificationIndexes.some(i => i.name === 'userId_1')) {
          await db.collection('gamifications').dropIndex('userId_1');
        }
        console.log('Successfully cleaned up old unique indexes.');
      }
    } catch (err) {
      console.log('Index cleanup (expected on first run):', (err as Error).message);
    }
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`);
    process.exit(1);
  }
};

export default connectDB;
