import { CONFIG } from '@/config/env.config';
import mongoose from 'mongoose';

export async function connectDb() {
  try {
    await mongoose.connect(CONFIG.DATABASE_URL);
    console.log('Database connected');
  } catch (error) {
    console.error('Failed to connect database:', error);
  }
}
