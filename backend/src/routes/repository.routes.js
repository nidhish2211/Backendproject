const express=require('express')
const{getRepositories,createRepository,getRepositoryById}=require("../controllers/repository.controller")

const router=express.Router();

router.post("/",createRepository)
router.get("/",getRepositories)
router.get("/:id",getRepositoryById)

module.exports=router
