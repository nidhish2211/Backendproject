const express= require('express')

const {syncGitHubPullRequests,getRepositoryPullRequests}=require('../controllers/pullRequest.controller')

const router=express.Router()

router.post("/github/:owner/:repo/sync",syncGitHubPullRequests)
router.get("/repository/:repositoryId",getRepositoryPullRequests)

module.exports=router