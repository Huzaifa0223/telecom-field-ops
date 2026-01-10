const mongoose = require('mongoose');

const TeamSchema = new mongoose.Schema({
    name: { type: String, required: true }, // e.g., "Team Alpha"
    code: { type: String, required: true, unique: true }, // e.g., "T-01"
    leader: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    members: [{ type: String }], // Names of the other 3 people
    vehicleNumber: { type: String },
    region: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Team', TeamSchema);