import Joi from "joi";

const createItemSchema = Joi.object({
  name: Joi.string().max(255).required(),
  category: Joi.string().max(255).required(),
  description: Joi.string().required(),
  price: Joi.number().positive().precision(2).required(),
  images: Joi.array().items(Joi.string().uri()).optional(),
  condition: Joi.string().valid("new", "used").required(),
  quantity: Joi.number().integer().positive().required(),
  status: Joi.string().valid("available", "sold", "inactive").optional(),
});

const updateItemSchema = Joi.object({
  name: Joi.string().max(255).optional(),
  category: Joi.string().max(255).optional(),
  description: Joi.string().optional(),
  price: Joi.number().positive().precision(2).optional(),
  images: Joi.array().items(Joi.string().uri()).optional(),
  condition: Joi.string().valid("new", "used").optional(),
  quantity: Joi.number().integer().positive().optional(),
  status: Joi.string().valid("available", "sold", "inactive").optional(),
});



export {createItemSchema, updateItemSchema};