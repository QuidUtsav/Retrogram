import {createPost,likePost,unlikePost,getAllPosts, getMyPost} from "../controller/post.controller.js";
import { Router } from "express";
import { authorize } from "../middleware/auth.middleware.js";

const postRouter = Router()

postRouter.get("/myPost", authorize,getMyPost);

postRouter.get("/feed", getAllPosts);

postRouter.post("/", authorize, createPost);

postRouter.post("/:postId/like", authorize, likePost);

postRouter.delete("/:postId/like", authorize, unlikePost);


export default postRouter