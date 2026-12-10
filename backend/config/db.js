import mongoose from 'mongoose'


const DBconnection = async ()=>{
  try {
    await mongoose.connect('mongodb+srv://rkcswala_db_user:ijG0IOGDmnCmBAF8@cluster0.vzh6et2.mongodb.net/carshowroom')
    console.log('Db connected successfully');
    
  } catch (error) {
    console.log('db connection failed',error);
    
  }
}

export default DBconnection;