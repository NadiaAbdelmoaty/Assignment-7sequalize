import Sequelize from 'sequelize';

export const sequelize = new Sequelize("seven","root","root",{
    host:"127.0.0.1",
    dialect:"mysql"
})
export const connectionDB= async()=>{
try {
   await sequelize.authenticate()
    console.log("connected to DB")
} catch (error) {
        console.log("can't connect to DB")

}
}

export const connectionDBSync=async()=>{
    try {
        await sequelize.sync({alter:false,force:false})
        console.log("connected to DB Sync")

    } catch (error) {
        console.log(`can't connect to DB Sync ${error}`)
        
    }
}
