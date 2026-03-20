import { DataTypes } from "sequelize";
import { sequelize } from "../../config/dbConfig.js";

const Cart = sequelize.define("Cart", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "Users",
            key: "id",
        },
    },
    
});

Cart.sync()

export default Cart;