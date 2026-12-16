import sequelize from "../config/db";
import { DataTypes,Sequelize,Model } from "sequelize";

class User extends Model{}

User.init(
        {
        id:{
            type:DataTypes.INTEGER,
            allowNull:false,
            autoIncrement:true
        },
        firstName:{
            type:DataTypes.STRING,
            allowNull:true
        },
        lastName:{
            type:DataTypes.STRING,
            allowNull:true
        },
        email:{
            type:DataTypes.STRING,
            unique:true,
            allowNull:false
        },
        passwordHash:{
            type:DataTypes.STRING,
            allowNull:false
        },
        refreshToken:{
            type:DataTypes.STRING,
            allowNull:true,
        },
        profilePic:{
            type:DataTypes.STRING,
            allowNull:true,
            defaultValue:null
        },
        createdAt:{
            type:DataTypes.DATE
        }
    },
    {
        sequelize,
        timestamps:true,
        modelName:'User'
    }
)