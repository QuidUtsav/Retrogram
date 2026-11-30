import express from "express";
import { Env }  from "./src/config/env.config.js";
import connectDb from "./src/config/database.config.js";

const app = express();
const port =Env.port
app.get("/",(req,res)=>{

    res.send("Hello world");
    
})


app.listen(port,()=>{
    console.log(process.env.PORT);
    
})
connectDb();