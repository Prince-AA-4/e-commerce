import { DataTypes } from "sequelize";
import { sequelize } from "../../config/dbConfig.js";

const Order = sequelize.define("Order", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
    },
    buyerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "Users",
            key: "id",
        },
    },
    totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM("pending", "paid", "shipped", "completed", "cancelled"),
        allowNull: false,
        defaultValue: "pending",
    },
    shippingAddress: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
});


Order.sync();
export default Order;