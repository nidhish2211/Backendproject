const express=require('express')
const{getRepositories,createRepository,getRepositoryById,syncGitHubRepository}=require("../controllers/repository.controller")

const router=express.Router();

router.post("/",createRepository)
router.post("/sync", syncGitHubRepository);
router.get("/",getRepositories)
router.get("/:id",getRepositoryById)

module.exports=router
