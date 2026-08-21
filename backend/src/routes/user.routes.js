const express=require('express')
const {createUser,getCurrentUser}=require("../controllers/user.controller")

const router=express.Router();
router.post("/",createUser);
router.get("/me",getCurrentUser);

module.exports=router;