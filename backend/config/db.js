import mongoose from 'mongoose'


const DBconnection = async ()=>{
  try {
    await mongoose.connect(process.env.DATABASE_URI)
    console.log('Db connected successfully');
    
  } catch (error) {
   message: error.message
  }
}

export default DBconnection;