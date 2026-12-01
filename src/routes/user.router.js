import Router from "express";
import {createUser} from "../controller/user.controller.js";

const userRouter = Router();

userRouter.post("/register",createUser);
userRouter.get("/register",(req,res)=>{
    res.send("register her")
});

export default userRouter;