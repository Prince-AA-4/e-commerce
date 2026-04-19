import {
  getCartItems as getCart,
  addItemToCart,
  updateCartItem,
  deleteCartItem,
  clearCart,
} from "../services/cartService.js";

// Get cart
export const getCartController = async (req, res, next) => {
  try {
    const { cart, total } = await getCart(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Cart retrieved successfully",
      data: { cart, total },
    });
  } catch (error) {
    next(error);
  }
};

// Add item to cart
export const addItemToCartController = async (req, res, next) => {
  try {
    const cartItem = await addItemToCart(req.user.id, req.body);

    return res.status(201).json({
      success: true,
      message: "Item added to cart successfully",
      data: cartItem,
    });
  } catch (error) {
    if (error.message === "Item not found or unavailable") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
    if (error.message.startsWith("Only")) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

// Update cart item quantity
export const updateCartItemController = async (req, res, next) => {
  try {
    const cartItem = await updateCartItem(
      req.user.id,
      req.params.itemId,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Cart item updated successfully",
      data: cartItem,
    });
  } catch (error) {
    if (error.message === "Cart not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
    if (error.message === "Item not found in cart") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
    if (error.message.startsWith("Only")) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

// Remove item from cart
export const deleteCartItemController = async (req, res, next) => {
  try {
    const result = await deleteCartItem(req.user.id, req.params.itemId);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    if (error.message === "Cart not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
    if (error.message === "Item not found in cart") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};

// Clear cart
export const clearCartController = async (req, res, next) => {
  try {
    const result = await clearCart(req.user.id);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    if (error.message === "Cart not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
    next(error);
  }
};
