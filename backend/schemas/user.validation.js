import Joi from"joi";





const updateUserSchema = Joi.object({
  fullName: Joi.string().max(255).optional(),
  userName: Joi.alphanum().min(3).max(30).optional(),  
  avatar: Joi.string().uri().optional(),
  contact: Joi.string().min(10).max(20).optional(),
});



export default updateUserSchema;