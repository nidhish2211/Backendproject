const express=require('express')

const {getGitHubRepository, getGitHubPullRequest}=require('../controllers/github.controller')

const router=express.Router()

router.get("/repositories/:owner/:repo",getGitHubRepository)
router.get("/repositories/:owner/:repo/pull-requests",getGitHubPullRequest)

module.exports=router