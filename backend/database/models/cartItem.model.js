import { DataTypes } from "sequelize";
import { sequelize } from "../../config/dbConfig.js";

const CartItem = sequelize.define("CartItem", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
    },
    cartId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "Carts",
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
    }
});
CartItem.sync()

export default CartItem;
