import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
import DBconnection from './config/db.js';
import carbookingRoute from './Routes/carbookingRoute.js';
import Adminroute from './Routes/Adminroute.js'
import AddcarRoute from './Routes/AddcarRoute.js'
import ServiceRoute from './Routes/ServiceRoute.js';
import messageRoute from './Routes/messageRoute.js'

const app = express();
app.use(cors({
  origin: 'https://carshowroom123.vercel.app'||'https://carshowroom420.vercel.app',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use('/api/carbooking', carbookingRoute);
app.use('/api',Adminroute);
app.use('/api',AddcarRoute);
app.use('/api/service',ServiceRoute)
app.use('/api/contact',messageRoute)

app.get('/', (req, res) => {
    res.send('Server is running successfully!');
});



const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`Server is start on port ${port}`);
    DBconnection()
});