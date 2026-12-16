import sequelize from "../config/db";
import { DataTypes,Sequelize,Model } from "sequelize";
import { JobStatus } from "../types/jobs.types";

class Job extends Model {}

Job.init(
    {
        id:{
            type:DataTypes.INTEGER,
             allowNull:false,
            autoIncrement:true

        },
        user_id:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        title:{
            type:DataTypes.TEXT,
            allowNull:false

        },
        company:{
            type:DataTypes.STRING(200),
            allowNull:false

        },
        status:{
            type:DataTypes.ENUM(...Object.values(JobStatus)),
            allowNull:false,
            defaultValue:JobStatus.Applied
        },
        date_applied:{
            type:DataTypes.DATE,
            allowNull:true,
            defaultValue:null
        }
    }
    ,{
        sequelize,
        timestamps:true,
        modelName:'Job'
    }
)