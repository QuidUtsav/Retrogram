import Router from "express";
import {createUser, loginUser} from "../controller/user.controller.js";
import { authorize } from "../middleware/auth.middleware.js";

const userRouter = Router();

userRouter.post("/register",createUser);

userRouter.get("/register",(req,res)=>{
    res.send("register her")
});

userRouter.post("/login",loginUser);

userRouter.get("/me",authorize,(req,res)=>{
    res.json(req.user)
})

export default userRouter;