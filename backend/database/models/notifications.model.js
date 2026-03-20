import { sequelize } from "../../config/dbConfig.js";
import { DataTypes } from "sequelize";


export const Notification = sequelize.define("Notification",{
    id:{
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
    },
    title:{
        type: DataTypes.STRING,
        allowNull: false
    },
    message:{
        type: DataTypes.TEXT,
        allowNull: false, 
    },
    isRead: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
    },
    referenceId: {
        type: DataTypes.UUID,
        allowNull: true,
    },
})

Notification.sync()