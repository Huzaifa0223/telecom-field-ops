const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  // Unique Identifier (e.g., "51028-8249_MW_XPIC_NEW_K")
  siteId: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true
  },
  
  // Project Details
  region: { type: String, default: "North" },
  projectName: { type: String, default: "Huawei" },
  
  // The Money Coming IN (Revenue)
  poNumber: { type: String }, 
  poAmount: { type: Number, default: 0 }, // The amount Huawei pays you
  
  // The Work Status (Linked to ISDP)
  isdpStatus: {
    type: String,
    enum: ['Not Started', 'In Progress', 'Pending QC', 'Rejected', 'QC Passed'],
    default: 'Not Started'
  },
  
  // When was this job assigned?
  startDate: { type: Date, default: Date.now },
  completionDate: { type: Date }
}, {
  timestamps: true,
  toJSON: { virtuals: true }, // Important for calculating profit automatically
  toObject: { virtuals: true }
});

// VIRTUAL: Automatically calculate Total Expenses for this site
jobSchema.virtual('expenses', {
  ref: 'Expense',
  localField: 'siteId',
  foreignField: 'siteId'
});

module.exports = mongoose.model('Job', jobSchema);