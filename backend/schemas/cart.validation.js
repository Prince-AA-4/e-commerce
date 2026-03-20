import Joi from "joi";

export const addItemToCartSchema = Joi.object({
    itemId: Joi.string().uuid().required().messages({
        "string.uuid": "Item ID must be a valid UUID",
        "any.required": "Item ID is required",
    }),
    quantity: Joi.number().integer().min(1).max(100).required().messages({
        "number.base": "Quantity must be a number",
        "number.integer": "Quantity must be a whole number",
        "number.min": "Quantity must be at least 1",
        "number.max": "Quantity cannot exceed 100",
        "any.required": "Quantity is required",
    }),
});

export const updateCartItemSchema = Joi.object({
    quantity: Joi.number().integer().min(1).max(100).required().messages({
        "number.base": "Quantity must be a number",
        "number.integer": "Quantity must be a whole number",
        "number.min": "Quantity must be at least 1",
        "number.max": "Quantity cannot exceed 100",
        "any.required": "Quantity is required",
    }),
});