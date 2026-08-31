const express= require('express')

const {syncGitHubPullRequests}=require('../controllers/pullRequest.controller')

const router=express.Router()

router.post("/github/:owner/:repo/sync",syncGitHubPullRequests)

module.exports=router