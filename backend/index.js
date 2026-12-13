
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import DBconnection from './config/db.js';

import carbookingRoute from './Routes/carbookingRoute.js';
import Adminroute from './Routes/Adminroute.js';
import AddcarRoute from './Routes/AddcarRoute.js';
import ServiceRoute from './Routes/ServiceRoute.js';
import messageRoute from './Routes/messageRoute.js';

const app = express();

app.use(cors({
  origin: [
    'https://carshowroom123.vercel.app',
    'https://carshowroom-amb3.vercel.app'
  ],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/carbooking', carbookingRoute);
app.use('/api', Adminroute);
app.use('/api/showroomcar', AddcarRoute);
app.use('/api/service', ServiceRoute);
app.use('/api/contact', messageRoute);

app.get('/', (req, res) => {
  res.send('Server is running successfully!');
});

// Vercel serverless export
export default app;

// Local development
if (process.env.NODE_ENV !== 'production') {
  const port = process.env.PORT || 4000;

  app.listen(port, async () => {
    try {
      await DBconnection();
      console.log(`Server started on port ${port}`);
    } catch (error) {
      console.error('Database connection failed:', error);
    }
  });
}
