
const express = require("express");
const router = express.Router();

const {syncGitHubCommits,getRepositoryCommits,} = require("../controllers/commit.controller");

// Sync commits from GitHub
router.post("/github/:owner/:repo/sync", syncGitHubCommits);

// Get commits stored for a repository
router.get("/repository/:repositoryId", getRepositoryCommits);

module.exports = router;
