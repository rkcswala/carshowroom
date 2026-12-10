import express from "express";

import {addCar,getAddcardetails,updatecars,deletecars} from '../controller/Addcarcontroller.js';
const router = express.Router();


router.post('/addnewcar',addCar)
router.get('/getcardetails',getAddcardetails)
router.put('/updatecar/:id',updatecars)
router.delete('/deletecar/:id',deletecars)



export default router;