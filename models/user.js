const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const userSchema = new mongoose.Schema({
    name : {
        type:String ,
        required:true 
    },
    phone:{
        type : String,
        unique:true
    },
    address:String ,
    email:{
        unique:true ,
        type : String
    },
    password:String,
    role:{
        type : String,
        enum :['admin','user']
    }

    
})
userSchema.pre('save', async function() {
    if (!this.isModified('password')) return 
    this.password = await bcrypt.hash(this.password, 12);
    ;
})
userSchema.pre('save', async function() {
    this.phone = await bcrypt.hash(this.phone, 12);
    
})
userSchema.methods.comparePassword = async function (enteredPassword){
   return await bcrypt.compare(enteredPassword, this.password);
  
};

module.exports= mongoose.model('user',userSchema)