import express from 'express'
import { servicebooking,getbooking,updateservice,deleteservice } from '../controller/servicecontroller.js';


const router = express.Router();


router.post('/repairbooking',servicebooking)
router.get('/repairbookingdetails',getbooking)
router.put('/update/:id',updateservice)
router.delete('/delete/:id',deleteservice)




export default router;