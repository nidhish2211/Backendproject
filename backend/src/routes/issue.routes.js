const express = require("express");
const router = express.Router();

const {syncGitHubIssues,getRepositoryIssues} = require("../controllers/issue.controller");

router.post("/github/:owner/:repo/sync",syncGitHubIssues);
router.get("/repository/:repositoryId",getRepositoryIssues);

module.exports= router;