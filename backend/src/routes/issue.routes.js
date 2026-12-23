const express = require("express");
const router = express.Router();

const {
    syncGitHubIssues,
    getRepositoryIssues,
    getAllIssuesController
} = require("../controllers/issue.controller");

router.post("/github/:owner/:repo/sync",syncGitHubIssues);

router.get("/",getAllIssuesController);

router.get("/repository/:repositoryId",getRepositoryIssues);

module.exports=router;