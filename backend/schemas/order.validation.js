import Joi from "joi";

export const createOrderSchema = Joi.object({
    shippingAddress: Joi.string().min(10).max(255).required().messages({
        "string.base": "Shipping address must be a string",
        "string.min": "Shipping address must be at least 10 characters",
        "string.max": "Shipping address cannot exceed 255 characters",
        "any.required": "Shipping address is required",
    }),
});

export const updateOrderStatusSchema = Joi.object({
    status: Joi.string()
        .valid("pending", "paid", "shipped", "completed", "cancelled")
        .required()
        .messages({
            "string.base": "Status must be a string",
            "any.only": "Status must be one of: pending, paid, shipped, completed, cancelled",
            "any.required": "Status is required",
        }),
});

