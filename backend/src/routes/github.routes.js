const express=require('express')

const {getGitHubRepository}=require('../controllers/github.controller')

const router=express.Router()

router.get("/repositories/:owner/:repo",getGitHubRepository)

module.exports=router