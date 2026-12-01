import mongoose from "mongoose";
import {Env} from "./env.config.js";

async function connectDb(){
    await mongoose.connect(Env.dbConnectionString)
    console.log("connection to database sucessfull")
    
    mongoose.connection.on("disconnected",()=>{  // --> event listener for disconnection
        console.log("MongoDB disconnected");
    })
    
    mongoose.connection.on("connected",()=>{
        console.log("MongoDB connected");
    })
}
export default connectDb;