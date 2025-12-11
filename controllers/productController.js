const product = require('../models/porduct')
exports.addProduct=async (req,res)=>{    
    const {name ,isActive,isDeleted,stock,slug ,price , category ,desc, subCategory}=req.body
    const imgUrl = req.file.filename
    
    const myproduct = await product.create({name ,isActive,isDeleted,stock,slug ,imgUrl ,desc, price , category,subCategory})
    res.status(201).json({message:`product is created` , data:"myproduct"})
}
exports.getAllProduct= async (req,res)=>{
    const myproducts = await product.find()
if(myproducts){
    res.status(200).json({message:`products info`,data:myproducts})
}else{
    res.status(404).json({message:'Error, products not found'})
}
}
exports.bestSeller= async (req,res)=>{
const myproducts = await product
  .find({ isDeleted: false })
  .sort({ count: -1 })  
  .limit(5);
    
if(myproducts){
  return  res.status(200).json({message:`products info`,data:myproducts})
}else{
  return  res.status(404).json({message:'Error, products not found'})
}
}

exports.getProductBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    console.log(slug);
    
    
    const prod = await product.findOne({
      slug,
      isActive:true,
      isDeleted: false,
    });

    if (!prod) {
        return res.status(404).json({message:'Error, products not found'})
    }
console.log(prod);

    // Fetch related products (same subCategory, exclude current product)
    const relatedProducts = await product.find({
      slug: { $ne: slug },
      subCategory: prod.subCategory,
    });

   return res.status(200).json({
      message: 'Product retrieved successfully',
      data: prod,
      related: relatedProducts
    });

  } catch (error) {
return res.status(404).json({message:'Error, products not found'})

  }
};

exports.getProductsBySearchQuery = async (req, res, next) => {
  try {
    const { query } = req.query;
    console.log(query);
    
    // If query empty, return empty array (better UX)
    if (!query || query.trim() === "") {
      return res.status(200).json({
        message: "retrieved products successfully",
        data: []
      });
    }

    // Build search conditions
    const products = await product.find({
      isDeleted: false,
      isActive: true,
      $or: [
        { name: { $regex: query, $options: "i" } },
        { desc: { $regex: query, $options: "i" } }
      ]
    }).lean();
//  console.log(products);
    res.status(200).json({
      message: "retrieved products successfully",
      data: products
    });

  } catch (error) {
     res.status(404).json({message:'Error, products not found'})

  }
};

exports.getProductsForSubCategory= async (req,res)=>{
    const myproducts = await product.find({subCategory:req.params.id})
if(myproducts){
    res.status(200).json({message:`products info`,data:myproducts})
}else{
    res.status(404).json({message:'Error, products not found'})
}
}

exports.deleteProduct=async(req,res)=>{
const id = req.params.id;
const myproduct = await product.findByIdAndUpdate(id,{isDeleted:true});
if(myproduct){
    res.status(200).json({message:'product deleted',data:myproduct})
}else
{
    res.status(404).json({message:'Error, product not found'})
}
}
exports.getOneProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const prod = await product.findOne({
      _id: id,
      isDeleted: false
    });

    if (!prod) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product info",
      data: prod
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
exports.updateProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const {
      name,
      isActive,
      isDeleted,
      stock,
      slug,
      price,
      category,
      desc,
      subCategory
    } = req.body;
console.log('in upda');

    // Find product first
    const prod = await product.findOne({
      _id: id
    });

    if (!prod) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Update fields only if provided
    if (name) prod.name = name;
    if (desc) prod.desc = desc;
    if (slug) prod.slug = slug;
    if (category) prod.category = category;
    if (subCategory) prod.subCategory = subCategory;
    if (price) prod.price = price;
    if (stock) prod.stock = stock;
    if (isActive !== undefined) prod.isActive = isActive;
    if (isDeleted !== undefined) prod.isDeleted = isDeleted;

    // Update image if uploaded
    if (req.file && req.file.filename) {
      prod.imgUrl = req.file.filename;
    }

    // Save
    await prod.save();

    res.status(200).json({
      message: "Product updated successfully",
      data: prod
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
