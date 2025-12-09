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
exports.getProductsForSubCategory= async (req,res)=>{
    const myproducts = await product.find({subCategory:req.params.id})
if(myproducts){
    res.status(200).json({message:`products info`,data:myproducts})
}else{
    res.status(404).json({message:'Error, products not found'})
}
}
exports.getProductBySlug= async (req,res)=>{
    const slug = req.params.slug;
    const myproduct = await product.findOne({slug})
if(myproduct){
    res.status(200).json({message:`product (${slug}) info`,data:myproduct})
}else{
    res.status(404).json({message:'Error, product not found'})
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
exports.bestseller=async(req,res)=>{
const id = req.params.id;
const myproduct = await product.find({});
if(myproduct){
    res.status(200).json({message:'best seller',data:myproduct})
}else
{
    res.status(404).json({message:'Error, product not found'})
}
}