const mongoose = require('mongoose');
const { PositionsSchema } = require('../Schema/PositionSchema');

const PositionsModel = mongoose.model('Position', PositionsSchema);

module.exports = PositionsModel;
