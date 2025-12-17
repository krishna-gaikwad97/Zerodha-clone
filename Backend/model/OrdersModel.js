const mongoose=require('mongoose');

const OrdersSchema=require('../Schema/OrderSchema');

const OrderModel = mongoose.model('order',OrdersSchema);

module.exports= OrderModel;