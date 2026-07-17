import mongoose from "mongoose";

const connect_db = async function() 
{
    try {
        const conn = await mongoose.connect(`${process.env.DB_URI}/${process.env.DB_NAME}`);
        await console.log("connected to db !!!");
        return conn;
    } 
    catch (error) {
        console.log(error);
    }
}

export default connect_db;