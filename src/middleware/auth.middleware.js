import jwt from "jsonwebtoken"
import { Env } from "../config/env.config.js"
import userModel from "../models/user.model.js"

export async function authorize(req,res,next){
    const bearertoken = req.headers.authorization

    const token = bearertoken.split(" ")[0] === "Bearer" ? bearertoken.split(" ")[1] : bearertoken 

    const decodedPaylod= jwt.verify(token,Env.JWT_SECRET_KEY)
    const checkUser = await userModel.findOne({_id:decodedPaylod._id})
    
    if(!checkUser){
        return res.status(401).json({"message":"user not found please log in again"})
    }

    const user={
        "_id":checkUser._id,
        "email":checkUser.email,
        "username":checkUser.username
    }
    req.user = user
    console.log(user);

    next()
}