import { DataTypes } from "sequelize";
import { sequelize } from "../../config/dbConfig.js";

const Item = sequelize.define("Item", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
    },
    sellerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "Users",
            key: "id",
        },
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    images: {
        type: DataTypes.JSON,
        allowNull: true,
    },
    condition: {
        type: DataTypes.ENUM("new", "used"),
        allowNull: false,
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
    },
    status: {
        type: DataTypes.ENUM("available", "sold", "inactive"),
        allowNull: false,
        defaultValue: "available",
    },
});

Item.sync();
export default Item;