import userModel from "../models/user.model.js";


async function createUser(req,res){
    console.log(req.body);

    //extracting user info 
    const {email, username, password} = req.body

    //defining email construct
    const regexExpression = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
    if (regexExpression.test(email)!=email){
        res.status(400).json({"message":"invalid email"})
    }

    //checking if all fields are filled
    if (!email || !username || ! password){
        res.status(400).json({"message":"please fill all details"})
    }

    //checking for existing email
    const existingEmail = await userModel.findOne({email:email})
    if(existingEmail){
        res.status(400).json({"message":"User already exists, please try with different email"})
    }

    //checking for existing username 
    const existingUsername = await userModel.findOne({username:username})
        if(existingUsername){
        res.status(400).json({"message":"Username already exists, please try with different username"})
    }

    //hashing password
    

    const user = await userModel.create({
        email:email,
        username:username,
        password:password
    })
    if(user){
        res.status(201).json({
            "email":user.email,
            "username":user.username
        })
    }
}

export default createUser;