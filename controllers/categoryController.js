const  category = require('../models/category');
exports.addCategory = async (req,res)=>{
    const {name , desc} = req.body
        const imgUrl = req.file.filename
        const myproduct =await category.create({name , desc ,imgUrl})
        res.status(201).json({message :`the category is added`, data : myproduct})
}
exports.getAllCategory=async(req,res)=>{
       const myCategorys = await  category.find({isDeleted:false}).populate({ path: 'subCategories',
    match: { isDeleted: false }  
  });
 console.log(myCategorys);
 
    if(!myCategorys){
        res.status(404).json({message:`the categorys not found`})
    }else{
        res.status(200).json({message:`categors info` , data:myCategorys})
    }
}
exports.deleteCategory=async(req,res)=>{
    const id = req.params.id
    const myCategory = await category.findByIdAndUpdate(id,{isDeleted:true})
    if(myCategory){
        res.status(200).json({message:`the categorys isDelted`, data:myCategory})
    }else{
        res.status(404).json({message:`category not found` })
    }
}
