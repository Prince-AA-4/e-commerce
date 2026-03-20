import Joi from "joi";

export const registerSchema = Joi.object({
  fullName: Joi.string().max(255).required(),
  userName: Joi.alphanum().min(3).max(30).required(),
  email: Joi.string()
    .email({ maxDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required(),
  password: Joi.string().min(6).required(),
  contact: Joi.string().min(10).max(20).required(),
  role: Joi.string().valid("buyer", "admin", "seller").required(),
});

export const loginSchema = Joi.object({
  email: Joi.string()
    .email({ maxDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required(),
  password: Joi.string().min(6).required(),
});
