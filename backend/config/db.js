import mongoose from 'mongoose'


const DBconnection = async ()=>{
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/carshowroom')
    console.log('Db connected successfully');
    
  } catch (error) {
    console.log('db connection failed',error);
    
  }
}

export default DBconnection;