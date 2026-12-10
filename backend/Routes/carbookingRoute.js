import express from 'express';

import { carBooking,getCarBookingDetails,editCarBooking,deleteCarBooking } from '../controller/carbookingcontroller.js';

const router = express.Router();

router.post('/book', carBooking);
router.get('/details', getCarBookingDetails);
router.put('/update/:id',editCarBooking);
router.delete('/delete/:id',deleteCarBooking)

export default router;