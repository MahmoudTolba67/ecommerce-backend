const Joi = require('joi');

const AddressJoi= Joi.object({
    governorate: Joi.string().required(),
    city: Joi.string().required(),
    details: Joi.string().required(),
  }).options({ stripUnknown: true });
const CreateUser= Joi.object({
    name: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().regex(/^01[0-9]{9}$/)
        .messages({ 'string.pattern.base': 'Phone number must have 11 digits.' })
        .required(),
    password: Joi.string().pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?=.{8,})/)
      .required(),
    address: AddressJoi,
    // role: Joi.string().valid('admin', 'user').required(),
  }).options({ stripUnknown: true });
const UpdateUser= CreateUser.fork(
['name','email','phone','password','address'], (schema) => schema.optional()
).options({ stripUnknown: true });

const LoginUser = UpdateUser.fork(
['email','password'], (schema) => schema.required()
).options({ stripUnknown: true });

 

module.exports={CreateUser,UpdateUser,LoginUser,ForgetPasswordUser}