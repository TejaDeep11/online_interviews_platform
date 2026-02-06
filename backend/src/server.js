import express from 'express';
import { ENV } from './lib/env.js';
import path from 'path';
import { connectDB } from './lib/db.js';

const app = express();
const __dirname = path.resolve();

console.log('Environment:', ENV.NODE_ENV);
console.log('Port:', ENV.PORT);

// API routes
app.get('api/', (req, res) => {
  res.status(200).json({msg:'Hiiii World'});
});

app.get('/api/hi', (req, res) => {
  res.status(200).json({msg:'Hello World'});
});

const PORT = ENV.PORT || 3000;

if (ENV.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  
  app.get('/{*any}', (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
} else {
  // In development, just run backend on 3000
  // Frontend will run separately on 5173
  console.log('Running in development mode');
  console.log('Backend API: http://localhost:3000/api');
  console.log('Frontend should run on: http://localhost:5173');
}


const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`hey Server running on port ${PORT}`);
      });
    
  }
  catch (error) {
    console.error("Failed to start server:", error);
  }
};

startServer();