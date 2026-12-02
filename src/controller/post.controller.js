import postModel from "../models/post.model.js";

export async function createPost(req,res){

    const {caption, image} = req.body;

    if(!caption || !image){
        return res.status(401).json({"message":"image and caption are compulsary"})
    }

    const post = await postModel.create({
        "caption":caption,
        "image":image,
        "userId":req.user._id
    })

    if(!post){
        return res.status(500).json({"message":"internal server error, post not created"})
    }

    return res.status(201).json({"message":"post created successfully"})
}

export async function getMyPost(req,res){
    const myPosts = await postModel.find({userId:req.user._id}).populate("userId","username");
    if(!myPosts){
        return res.status(200).json({"message":"You haven't created any post!"})
    }
    return res.status(200).json({
        "message":"post fetched successfully",
        "post":myPosts
    })
}

export async function likePost(req, res) {
    
    const { postId } = req.params; //localhost:3000/post/12
    const userId = req.user._id;

    const post = await postModel.findById(postId);

    if (!post) {
        return res.status(404).json({
        message: "Post not found"
        });
    }

    // Check if user already liked the post
    const alreadyLiked = post.likes.includes(userId);
    if (alreadyLiked) {
        return res.status(400).json({
        message: "You already liked this post"
        });
    }

    post.likes.push(userId);

    await post.save();

    return res.status(200).json({
        message: "Post liked successfully",
        likesCount: post.likes.length
    });
}

export async function unlikePost(req, res) {
    const { postId } = req.params;
    const userId = req.user._id;

    const post = await postModel.findById(postId);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    post.likes = post.likes.filter(
        id => id.toString() !== userId.toString()
    );

    await post.save();

    return res.status(200).json({
        message: "Post unliked successfully",
        likesCount: post.likes.length
    });
}

export async function getAllPosts(req, res) {

    const posts = await postModel.find()
        .populate("userId", "username")
        .sort({ createdAt: -1 });

    return res.status(200).json({
        message: "Posts fetched successfully",
        totalPosts: posts.length,
        posts
    });
}