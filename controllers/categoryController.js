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
exports.updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, desc } = req.body;

    // Find category first
    const myCategory = await category.findById(id);

    if (!myCategory || myCategory.isDeleted) {
      return res.status(404).json({ message: `Category not found` });
    }

    // Update fields only if provided
    if (name) myCategory.name = name;
    if (desc) myCategory.desc = desc;

    // If new image uploaded
    if (req.file && req.file.filename) {
      myCategory.imgUrl = req.file.filename;
    }

    // Save changes
    await myCategory.save();

    res.status(200).json({
      message: `Category updated successfully`,
      data: myCategory
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
exports.getCategory = async (req, res) => {
  try {
    const id = req.params.id;

    const myCategory = await category
      .findOne({ _id: id, isDeleted: false })

    if (!myCategory) {
      return res.status(404).json({ message: `Category not found` });
    }

    res.status(200).json({
      message: `Category info`,
      data: myCategory
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
