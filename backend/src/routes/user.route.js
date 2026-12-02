import express from 'express'
import {
    createUser,
    getAllUsers,
    getOneUser,
    updateUser,
    deleteUser
} from '../controllers/user.controller.js';
import {searchUsers} from '../controllers/search.controller.js'


const router = express.Router();

router.post("/register", createUser)
router.get("/", getAllUsers)
router.get("/search", searchUsers);
router.get("/:id", getOneUser);
router.patch("/:id", updateUser);
router.delete("/:id", deleteUser)

export default router;