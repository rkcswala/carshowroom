import express from 'express';
import {adminLogin} from '../controller/Admincontroller.js';


const router = express.Router();

router.post('/admin',adminLogin)

export default router;