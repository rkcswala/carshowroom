
import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    trim: true
  },

  brand: {
    type: String,
    required: true,
    trim: true
  },

  price: {
    type: String,
    required: true
  },

  model: {
    type: String,
    required: true
  },

  year: {
    type: Number,
    required: true
  },

  fuel: {
    type: String,
    required: true,
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG']
  },

  transmission: {
    type: String,
    enum: ['Manual', 'Automatic'],
    required: true
  },

  type: {
    type: String,
    enum: ['SUV', 'Sedan', 'Hatchback', 'Luxury', 'Sports'],
    required: true
  },

  color: {
    type: String,
    required: true
  },

  mileage: {
    type: String,
    required: true
  },

  seats: {
    type: Number,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  features: {
    type: [String],
    default: []
  }

}, {
  timestamps: true
});

const cars = mongoose.model('Car', carSchema);

export default cars;
