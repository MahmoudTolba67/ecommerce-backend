const mongoose = require('mongoose')
const categorySchema = new mongoose.Schema({

name :{
    type : String ,
    required: true ,
},
desc:String,
imgUrl : String,
isDeleted:{
    type:Boolean,
    default:false
}
}
,{
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});


categorySchema.virtual('subCategories', {
    ref: 'subcategory',
    localField: '_id',
    foreignField: 'category',
});


module.exports=mongoose.model('category',categorySchema)