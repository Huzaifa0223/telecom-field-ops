const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  // Link to the Job
  siteId: { 
    type: String, 
    required: true, 
    index: true 
  },

  // Who spent the money?
  teamMember: { 
    type: String, 
    required: true 
  }, // Later we can link this to a User ID

  // What type of expense? (Matches your Excel columns)
  category: { 
    type: String, 
    required: true,
    enum: [
      'FT',         // Forward Transportation
      'RT',         // Reverse Transportation
      'ATW',        // Anti-Theft Wall
      'Fueling',    // Vehicle Fuel
      'Refreshment',// Food/Drinks
      'Labor',      // Loading/Unloading
      'Toll Tax',   // Road tolls
      'Other'
    ] 
  },

  // The Details
  amount: { type: Number, required: true },
  description: { type: String }, // e.g., "Islamabad to Mardan..."
  receiptImage: { type: String }, // URL for the image
  
  // Verification Status
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Expense', expenseSchema);