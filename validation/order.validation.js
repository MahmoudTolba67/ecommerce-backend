const Joi = require('joi');
const mongoose = require('mongoose');

 const objectIdValidation = (value, helpers) => {
     if (!mongoose.Types.ObjectId.isValid(value)) { // Or ObjectId.isValid(value) if using pure MongoDB
         return helpers.error('any.invalid', { message: 'Invalid ObjectId' });
     }
     return value;
 };


 const UserSchema= Joi.object({
    // user: Joi.custom(objectIdValidation, 'ObjectId validation').required(),
     phone: Joi.string().regex(/^01[0-9]{9}$/)
            .messages({ 'string.pattern.base': 'Phone number must have 11 digits.' })
            .required(),    
     address:  Joi.string().required(),

 }).options({ stripUnknown: true });

 const productsSchema= Joi.object({
    _id: Joi.custom(objectIdValidation, 'ObjectId validation').required(),
    quantity: Joi.number().required(),
    price: Joi.number().required(),

 }).options({ stripUnknown: true });

const CreateOrder= Joi.object({
    user: UserSchema.required(),
    products: Joi.array().items(productsSchema).min(1).required(),
    status:Joi.string().valid('pending','preparing','cancelByClient','shipped','delivered','refunded','cancelByAdmin'),
    //  totalPrice:Joi.number().required(),
     orderedAt:Joi.date(),
  }).options({ stripUnknown: true });
const UpdatedOrder= CreateOrder.fork(
['user','products'], (schema) => schema.optional()
).options({ stripUnknown: true });

const StatusValidate= Joi.object({
    status:Joi.string().valid('pending','preparing','cancelByClient','shipped','delivered','refunded','cancelByAdmin'),
 
}).options({ stripUnknown: true });
const changeStatusByAdminValidate= Joi.object({
       status:Joi.string().valid('preparing','shipped','delivered','refunded','cancelByAdmin'),
 
}).options({ stripUnknown: true });
module.exports={CreateOrder,UpdatedOrder,StatusValidate,changeStatusByAdminValidate}