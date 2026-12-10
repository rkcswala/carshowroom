import express from 'express';
import {messagepost,getmessage,delmessage} from '../controller/messsagecontroller.js'

const router = express.Router()
 router.post('/postmessage',messagepost)
 router.get('/allmessage',getmessage)
 router.delete('/delete/:id',delmessage)

export default router;