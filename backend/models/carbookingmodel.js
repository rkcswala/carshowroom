import mongoose from "mongoose";

const carbookSchema = new mongoose.Schema({
 name:{
  type:String,
  required:true
 },
  address:{
  type:String,
  required:true
 },
 phone:{
  type:String,  
  required:true
 },
 

  payment:{
  type:String,
  required:true
 },
  date: {
  type: String,
  required: true
}
},{ timestamps: true });

const Carbooking = mongoose.model("CarBooking", carbookSchema);

export default Carbooking;