import { DataTypes } from "sequelize";
import { sequelize } from "../../config/dbConfig.js";



export const User = sequelize.define('User',{
    id:{
        type:DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey:true,
    },
    fullName:{
        type: DataTypes.STRING,
        allowNull:false,
    },
    userName:{
        type:DataTypes.STRING,
        allowNull: false,
        unique:true
    },
    email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        
    },
    password:{
        type: DataTypes.STRING,
        allowNull:false,
    },
    contact:{
        type:DataTypes.STRING,
        allowNull: true,
    },
    avatar:{
        type: DataTypes.STRING,
        allowNull: true
    },
    role:{
        type: DataTypes.ENUM("buyer", "admin", "seller"),
        allowNull: false,
        defaultValue:"buyer"
    },
    resetPasswordToken: {
        type: DataTypes.STRING,
        allowNull: true // Only has a value when a reset is requested
    },
    resetPasswordExpires: {
        type: DataTypes.DATE,
        allowNull: true // Only has a value when a reset is requested
    }
})


User.sync()