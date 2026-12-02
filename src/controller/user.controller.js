import userModel from "../models/user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { Env } from "../config/env.config.js";

export async function createUser(req,res){
    console.log(req.body);

    //extracting user info 
    const {email, username, password} = req.body

    //defining email construct
    const regexExpression = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
    if (!regexExpression.test(email)){
        return res.status(400).json({"message":"invalid email"})
    }

    //checking if all fields are filled
    if (!email || !username || ! password){
        return res.status(400).json({"message":"please fill all details"})
    }

    //checking for existing email
    const existingEmail = await userModel.findOne({email:email})
    if(existingEmail){
        return res.status(400).json({"message":"User already exists, please try with different email"})
    }

    //checking for existing username 
    const existingUsername = await userModel.findOne({username:username})
        if(existingUsername){
        return res.status(400).json({"message":"Username already exists, please try with different username"})
    }

    //hashing password
    const hashedpassword = bcrypt.hashSync(password,10)

    const user = await userModel.create({
        email:email,
        username:username,
        password:hashedpassword
    })
    if(!user){
        return res.status(500).json({
            "message":"Internal server error"
        })
    }
    if(user){
        return res.status(201).json({
            "message":"account created successfully"
        })
    }
}

export async function loginUser(req, res){
    //check for submission
    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({message: "please provide both email n password"});
    }

    //check if user exists
    const user = await userModel.findOne({email: email});
    if(!user){
        return res.status(404).json({message: "User not found please register first"});
    }

    //password wrong
    const isPasswordMatch = bcrypt.compareSync(password, user.password);
    if(!isPasswordMatch){
        return res.status(401).json({message: "Wrong password, try again"});
    }

    //jwt creation
    const payload = {
        _id : user._id,
        email: user.email,
        username: user.username,
    }
    const token = jwt.sign(payload, Env.JWT_SECRET_KEY , {expiresIn: "30d"});

    return res.status(200).json({
        message: "Login successful",
        access_token: token
    })
}
