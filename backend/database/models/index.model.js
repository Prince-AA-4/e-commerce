import { User } from "./user.model.js";
import Item from "./items.model.js";
import { Notification } from "./notifications.model.js";
import Cart from "./cart.model.js";
import CartItem from "./cartItem.model.js";
import Order from "./order.model.js";
import OrderItem from "./orderItem.model.js";



//Associations
Cart.hasMany(CartItem, { foreignKey: "cartId" });
CartItem.belongsTo(Cart, { foreignKey: "cartId" });

Item.hasMany(CartItem, { foreignKey: "itemId" });
CartItem.belongsTo(Item, { foreignKey: "itemId" });

Cart.belongsTo(User, { foreignKey: "userId" });
User.hasOne(Cart, { foreignKey: "userId" });

Order.hasMany(OrderItem, { foreignKey: "orderId" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

Item.hasMany(OrderItem, { foreignKey: "itemId" });
OrderItem.belongsTo(Item, { foreignKey: "itemId" });


User.hasMany(Order, { foreignKey: "buyerId" });
Order.belongsTo(User, { foreignKey: "buyerId" });

User.hasMany(Item, { foreignKey: "sellerId" });
Item.belongsTo(User, { foreignKey: "sellerId" });


User.hasMany(Notification, { foreignKey: "userId" });
Notification.belongsTo(User, { foreignKey: "userId" });