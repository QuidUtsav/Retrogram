import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    caption:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"user"
    },
    likes:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }]

},{timestamps:true})

const postModel = mongoose.model("post",postSchema)
export default postModel;