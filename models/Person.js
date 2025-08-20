const mongoose = require('mongoose');

// Person Schema Definition
// This schema defines the structure for Person documents in MongoDB
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Name is required field
    trim: true // Remove whitespace from beginning and end
  },
  age: {
    type: Number,
    min: 0, // Age cannot be negative
    max: 150 // Reasonable maximum age
  },
  favoriteFoods: {
    type: [String], // Array of strings
    default: [] // Default to empty array if not provided
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Create and export the Person model
module.exports = mongoose.model('Person', personSchema);
