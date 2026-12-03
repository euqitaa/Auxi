import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

// Load environment variables from backend/.env into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware: allow requests from our React frontend & parse JSON request bodies
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

// Health-check route to verify the server is running
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Auxi backend is running!',
    timestamp: new Date().toISOString(),
  });
});

// Connect to MongoDB, then start the Express server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
