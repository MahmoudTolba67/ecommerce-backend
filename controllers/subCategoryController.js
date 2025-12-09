const  subCategory = require('../models/subCategory');
exports.addSubCategory = async (req,res)=>{
         const {name , desc , category,slug}  = req.body
        const imgUrl = req.file.filename
        const myproduct =await subCategory.create({name , desc ,imgUrl,category,slug})
        res.status(201).json({message :`the subCategory is added`, data : myproduct})
}
exports.getAllSubCategory=async(req,res)=>{
    const mySubCategorys = await subCategory.find()
    if(!mySubCategorys){
        res.status(404).json({message:`the subCategory not found`})
    }else{
        res.status(200).json({message:`subCategory info` , data:mySubCategorys})
    }
}
exports.getSubCategorysForCategory=async(req,res)=>{
    const mySubCategorys = await subCategory.find({category:req.params.id})
    if(!mySubCategorys){
        res.status(404).json({message:`the subCategory not found`})
    }else{
        res.status(200).json({message:`subCategory info` , data:mySubCategorys})
    }
}
exports.deleteSubCategory=async(req,res)=>{
    id = req.params.id
    const mySubCategory = await subCategory.findByIdAndUpdate(id,{isDeleted:true})
    if(mySubCategory){
        res.status(200).json({message:`subCategorys isDeleted`, data:mySubCategory})
    }else{
        res.status(404).json({message:`subCategory not found` })
    }
}