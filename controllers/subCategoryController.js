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
    console.log('deleteSubCategory',id);
    
    const mySubCategory = await subCategory.findByIdAndUpdate(id,{isDeleted:true})
    if(mySubCategory){
        res.status(200).json({message:`subCategorys isDeleted`, data:mySubCategory})
    }else{
        res.status(404).json({message:`subCategory not found` })
    }
}
exports.getOneSubCategory = async (req, res) => {
  try {
    const id = req.params.id;

    const mySubCategory = await subCategory.findOne({
      _id: id,
      isDeleted: false
    });

    if (!mySubCategory) {
      return res.status(404).json({ message: `SubCategory not found` });
    }

    res.status(200).json({
      message: `SubCategory info`,
      data: mySubCategory
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
exports.updateSubCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const mySubCategory = await subCategory.findOne({
      _id: id,
      isDeleted: false
    });

    if (!mySubCategory) {
      return res.status(404).json({ message: `SubCategory not found` });
    }

    // Update only provided fields
    if (req.body?.name) mySubCategory.name = req.body.name;
    if (req.body?.desc) mySubCategory.desc = req.body.desc;
    if (req.body?.category) mySubCategory.category = req.body.category;
    if (req.body?.slug) mySubCategory.slug = req.body.slug;
    if (req.body?.isDeleted) mySubCategory.isDeleted = req.body.isDeleted;

    // Update image if uploaded
    if (req.file && req.file.filename) {
      mySubCategory.imgUrl = req.file.filename;
    }
console.log('mySubCategory',req.body?.name);

    await mySubCategory.save();

    res.status(200).json({
      message: `SubCategory updated successfully`,
      data: mySubCategory
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message 
    });
  }
};
