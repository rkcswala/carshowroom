import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
dotenv.config();




import DBconnection from './config/db.js';
import carbookingRoute from './Routes/carbookingRoute.js';
import Adminroute from './Routes/Adminroute.js'
import AddcarRoute from './Routes/AddcarRoute.js'
import ServiceRoute from './Routes/ServiceRoute.js';
import messageRoute from './Routes/messageRoute.js'

const app = express();
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const allowedOrigins = [
  'https://carshowroom001.netlify.app',
  'https://carshowroom-admin.netlify.app'
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE",],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));


app.use(compression());


app.use(mongoSanitize());


const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.'
  }
});

app.use('/api', apiLimiter);


const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Try again later.'
  }
});







app.use('/api/carbooking', carbookingRoute);
app.use('/api', Adminroute);
app.use('/api/showroomcar', AddcarRoute);
app.use('/api/service', ServiceRoute)
app.use('/api/contact', messageRoute)

app.get('/', (req, res) => {
  res.send('Server is running successfully!');
});





const port = process.env.PORT || 4000;
const startServer = async () => {
  try {
    await DBconnection();

    app.listen(port, () => {
      console.log(`Server running on ${port}`);
    });
  } catch (error) {
    console.log("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();