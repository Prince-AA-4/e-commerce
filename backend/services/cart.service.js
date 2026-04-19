import Cart from "../database/models/cart.model.js";
import CartItem from "../database/models/cartItem.model.js";
import Item from "../database/models/items.model.js";
import logger from "../utils/logger.js";

const createCart = async (userId) => {
  try {
    let cart = await Cart.findOne({ where: { userId } });
    if (!cart) {
      cart = await Cart.create({ userId });
    }
    return cart;
  } catch (error) {
    logger.error("Error creating cart:", error);
    return null;
  }
};

const getCartItems = async () => {
  try {
    const cart = await Cart.findOne({
      where: { userId },
      include: [
        {
          model: CartItem,
          include: [
            {
              model: Item,
              attributes: [
                "id",
                "name",
                "price",
                "description",
                "condition",
                "quantity",
                "images",
                "category",
                "status",
              ],
            },
          ],
        },
      ],
    });
    if (!cart || cart.CartIems || cart.CartItems.length === 0) {
      return { cart: [], total: 0 };
    }
    const total = cart.CartItems.reduce((sum, cartItem) => {
      return sum + cartItem.quantity * cartItem.Item.price;
    }, 0);
    return { cart, total };
  } catch (error) {
    logger.error("Error fetching cart items:", error);
    return { cart: [], total: 0 };
  }
};

const addItemToCart = async (userId, { itemId, quantity }) => {
  try {
    const item = await Item.findOne({
      where: { id: itemId, status: "available" },
    });
    if (!item) {
      throw new Error("Item not found or not available");
    }
    if (quantity > item.quantity) {
      throw new Error(`Only ${item.quantity} of ${item.name} available`);
    }

    const cart = createCart(userId);

    const itemExistsInCart = await CartItem.findOne({
      where: {
        cartId: cart.id,
        itemId,
      },
    });

    if (itemExistsInCart) {
      const updatedQuantity = itemExistsInCart.quantity + quantity;
      if (updatedQuantity > item.quantity) {
        throw new Error(`Only ${item.quantity} of ${item.name} available`);
      }
      await itemExistsInCart.update({ quantity: updatedQuantity });
    }
    const cartItem = await CartItem.create({
      cartId: cart.id,
      itemId,
      quantity,
    });
    return cartItem;
  } catch (error) {
    logger.error("Error adding item to cart:", error);
    throw error;
  }
};

const updateCartItem = async (userId, { itemId, quantity }) => {
  try {
    const cart = await Cart.findOne({
      where: { userId },
    });
    const cartItem = await CartItem.findOne({
      where: {
        cartId: cart.id,
        itemId,
      },
    });
    if (!cart || !cart.CartItems || cart.CartItems.length === 0) {
      throw new Error("No item on cart");
    }

    const item = await Item.findOne({
      where: { id: itemId, status: "available" },
    });
    if (quantity > item.quantity) {
      throw new Error(`Only ${item.quantity} of ${item.name} available`);
    }
    await cartItem.update({ quantity });
    return cartItem;
  } catch (error) {
    logger.error("Error updating cartItem:", error);
    throw error;
  }
};

const deleteCartItem = async (userId, { itemId }) => {
  try {
    const cart = await Cart.findByOne({
      where: {
        userId,
      },
    });
    const cartItem = await CartItem.findOne({
      where: {
        cartId: cart.id,
        itemId,
      },
    });
    if (!cart || !cart.CartItems || cart.CartItems.length === 0) {
      throw new Error("No item found on cart");
    }
    await cartItem.destroy();
    return { message: "Item removed from cart" };
  } catch (error) {
    logger.error("Could not delete cart item:", error);
    throw error;
  }
};

const clearCart = async () => {
  try {
    const cart = await Cart.findOne({
      where: { userId },
    });
    if (!cart) {
      throw new Error("Cart not found");
    }
    await CartItem.destroy({
      where: {
        cartId: cart.id,
      },
    });
    return { message: "Cart Successfully cleared" };
  } catch (error) {
    logger.error("Could not clear cart:", error);
    throw error;
  }
};


export default {
  getCartItems,
  addItemToCart,
  updateCartItem,
  deleteCartItem,
  clearCart
}