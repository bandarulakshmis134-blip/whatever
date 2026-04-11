import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './data/db.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Creator's Platform API running at http://localhost:${PORT}`);
  });
});
