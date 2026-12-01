import express from 'express'
import {
    createPost,
    getAllPosts,
    getOnePost,
    editPost,
    deletePost
} from '../controllers/post.controller.js'

const router = express.Router();

router.post("/", createPost);
router.get("/", getAllPosts);
router.get("/:id", getOnePost);
router.patch("/:id", editPost);
router.delete("/:id", deletePost);

export default router;