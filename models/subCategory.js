const mongoose = require('mongoose')
const subCategorySchema = new mongoose.Schema({

    name:{
    type : String ,
    required: true 
},
desc:String,
imgUrl:String,
slug:String,

isDeleted:{
    type:Boolean,
    default:false
},
category:{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'category' , 
        required:true ,
    },
},{
    timestamps:true
}
)
module.exports=mongoose.model('subcategory',subCategorySchema)