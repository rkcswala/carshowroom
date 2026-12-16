import mongoose from "mongoose";

const serviceBookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  }
}, { timestamps: true });

const ServiceBooking = mongoose.model(
  "ServiceBooking",
  serviceBookingSchema
);

export default ServiceBooking;