exports.authorize=(...allwedRoles)=>{
    return (req,res,next)=>{
const role = req.user.role;
console.log(role);

if(allwedRoles.includes(role)){
    return next();
}
return res.status(403).json({message:'error, access denied'})
    }
}
