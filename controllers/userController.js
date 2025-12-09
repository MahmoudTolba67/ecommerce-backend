const user = require('../models/user')
exports.addUser = (role)=>{
    return async(req,res)=>{
         console.log(req.body);
       try{
            const {password,email,name,address,phone}=req.body ;
            console.log(password,email,name,address,phone);
            
            const myuser = await user.create({name,password,email,address,phone,role}) 
            res.status(201).json({message: `add new user` , data:myuser})
        }
        catch(error){
            res.status(500).json(error)}
     }
}
exports.getAllUsers = async(req,res)=>{
    const myusers= await user.find();
    res.status(200).json({message:'list of all users',data:myusers})
}
