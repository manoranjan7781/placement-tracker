import dns from 'node:dns';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import app from './app.js';

// Load .env from this folder, wherever the command is run from
dotenv.config({ path: fileURLToPath(new URL('.env', import.meta.url)) });

const { PORT = 5000, MONGO_URI } = process.env;

if (!MONGO_URI) {
  console.error('MONGO_URI is missing. Run "npm run setup" in the project folder.');
  process.exit(1);
}

// Some networks refuse the SRV lookup Atlas needs, so use public DNS for it
if (MONGO_URI.startsWith('mongodb+srv://')) dns.setServers(['8.8.8.8', '1.1.1.1']);

try {
  await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  app.listen(PORT, () => console.log(`Connected to MongoDB. API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  console.error('Check the password, and Atlas > Network Access > Add Current IP Address.');
  process.exit(1);
}
