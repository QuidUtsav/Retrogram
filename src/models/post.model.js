import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    caption:{
        type:String,
        require:true
    },
    image:{
        type:String,
        require:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        require:true,
        ref:"user"
    },
    likes:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }]

},{timestamps:true})

const postModel = mongoose.model("post",postSchema)
export default postModel;