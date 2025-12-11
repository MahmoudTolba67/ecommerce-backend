const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    name: String ,
    price: Number ,
    desc:String,
    imgUrl:String ,
    isActive:{
        type : Boolean,
        default:true
    },
    isDeleted:{
        type :Boolean,
        default: false,

    },
    stock :{
        type : Number ,
        default : 0 
    },
    category:{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'category' , 
        required:true ,
    },
    subCategory:{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'subCategory' , 
        required:true ,
    },
    slug:{
        type:String,
        unique:true
    },
    count:{
        type:Number,
        default:0
    }

},
{
    timestamps:true
    
})
module.exports=mongoose.model('product',userSchema)