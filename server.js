import express from "express";
import connect_db from "./src/common/db/db_connect.js";
import app from "./src/app.js"
import dotenv from "dotenv";

dotenv.config();

const starting = async function(){
    await connect_db();
    await console.log("connected to the db");
    console.log("server is running");
}

app.listen(process.env.PORT , starting);