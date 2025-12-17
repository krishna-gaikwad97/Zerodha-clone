const{schema, Schema}=require('mongoose');

const PositionsSchema=new Schema({
    Product:String,
    name:String,
    qty:Number,
    avg:Number,
    prices:Number,
    net:String,
    day:String,
    isLoss:Boolean,
});

module.exports={PositionsSchema};