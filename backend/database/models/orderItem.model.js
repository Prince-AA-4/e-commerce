import { DataTypes } from "sequelize";
import { sequelize } from "../../config/dbConfig.js";

const OrderItem = sequelize.define("OrderItem", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
    },
    orderId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "Orders",
            key: "id",
        },
    },
    itemId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "Items",
            key: "id",
        },
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
    },
    priceAtPurchase: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
});

OrderItem.sync();

export default OrderItem;

