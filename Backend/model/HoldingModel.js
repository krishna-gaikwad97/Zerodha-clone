const mongoose = require('mongoose');
const { HoldingSchema } = require('../Schema/HoldingSchema');

const HoldingModel = mongoose.model('Holding', HoldingSchema);

module.exports = HoldingModel;
