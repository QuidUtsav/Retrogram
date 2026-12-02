import express from "express";
import { Env }  from "./src/config/env.config.js";
import connectDb from "./src/config/database.config.js";
import userRouter from "./src/routes/user.routes.js";
import postRouter from "./src/routes/post.routes.js";
import { authorize } from "./src/middleware/auth.middleware.js";
const app = express();
const port =Env.port

app.use(express.json())
app.get("/",(req,res)=>{
    res.send("Hello world");
})
app.use(express.static("public"));
app.use("/postImage", express.static("src/postImage"));

app.use("/user",userRouter);
app.use("/post",postRouter);


app.listen(port,()=>{
    console.log(process.env.PORT);
    
})
connectDb();