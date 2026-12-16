import { Sequelize } from "sequelize";
import dotenv from "dotenv"

dotenv.config()

const sequelize = new Sequelize(process.env.DATABASE_URL as string)

export const conn  = async ()=>{
  try{
    const connect = await sequelize.authenticate()
    console.log('connection has been established')

  }catch(err){
    await sequelize.close()
    console.log('unable to establish connection',err)


  }
}

export default sequelize