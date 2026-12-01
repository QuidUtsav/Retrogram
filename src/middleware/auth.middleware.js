import jwt from "jsonwebtoken"
import { Env } from "../config/env.config"
import userModel from "../models/user.model"

export async function authorize(req,res,next){
    const bearertoken = req.headers.authorization

    if (bearertoken.split(" ")[0]=="Bearer"){
        const token = bearertoken.split(" ")[1]
    }
    else{
        return res.status(401).json({"message":"invalid attempt"})
    }

    const decodedPaylod= jwt.verify(bearertoken,Env.JWT_SECRET_KEY)
    const checkUser = await userModel.findOne({_id:decodedPaylod._id})
    
    if(!checkUser){
        return res.status(401).json({"message":"user not found please log in again"})
    }

    return res.status(201).json({
        "email":checkUser.email,
        "username":checkUser.username
    })

    next()
}