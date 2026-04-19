import { User } from "./user.model.js";
import Item from "./items.model.js";
import { Notification } from "./notifications.model.js";
import Cart from "./cart.model.js";
import CartItem from "./cartItem.model.js";
import Order from "./order.model.js";
import OrderItem from "./orderItem.model.js";

//Associations
Cart.hasMany(CartItem, {
  foreignKey: "cartId",
  as: "cartItems",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
CartItem.belongsTo(Cart, {
  foreignKey: "cartId",
  as: "cart",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Item.hasMany(CartItem, {
  foreignKey: "itemId",
  as: "cartItems",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
CartItem.belongsTo(Item, {
  foreignKey: "itemId",
  as: "item",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Cart.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
User.hasOne(Cart, {
  foreignKey: "userId",
  as: "cart",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Order.hasMany(OrderItem, {
  foreignKey: "orderId",
  as: "orderItems",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
OrderItem.belongsTo(Order, {
  foreignKey: "orderId",
  as: "order",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

Item.hasMany(OrderItem, {
  foreignKey: "itemId",
  as: "orderItems",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
OrderItem.belongsTo(Item, {
  foreignKey: "itemId",
  as: "item",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

User.hasMany(Order, {
  foreignKey: "buyerId",
  as: "orders",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
Order.belongsTo(User, {
  foreignKey: "buyerId",
  as: "buyer",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

User.hasMany(Item, {
  foreignKey: "sellerId",
  as: "items",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
Item.belongsTo(User, {
  foreignKey: "sellerId",
  as: "seller",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

User.hasMany(Notification, {
  foreignKey: "userId",
  as: "notifications",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
Notification.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
