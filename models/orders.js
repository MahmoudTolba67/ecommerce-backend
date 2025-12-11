const mongoose= require('mongoose');
const ProductsSchema=new mongoose.Schema({
    prodcut:{type:mongoose.Schema.Types.ObjectId,ref:'product'},
    quantity:Number
    ,price:Number
})
const UserSchema=new mongoose.Schema({
   user:{type:mongoose.Schema.Types.ObjectId,ref:'user'},
    name:{type:String,require:true,uniqe:true},
    phone:{type:String,require:true,uniqe:true},
    address:{type:String,require:true},
})
const orderSchema=new mongoose.Schema({
    user:{type:UserSchema},
    products:[{type:ProductsSchema,require:true}],
    totalPrice:Number,
    status:{
        type:String,
        enum:['pending','preparing','cancelByClient','shipped','delevered','refunded','cancelByAdmin']
    },
    orderedAt:{type:Date,default:Date.now(),}
},
{timestamps:true})



module.exports= mongoose.model('orders',orderSchema)
