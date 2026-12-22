const {getCommitsFromGitHub,} = require("../services/github.service");

const {syncCommits,getCommitsByRepository,} = require("../services/commit.service");

// Sync commits from GitHub into MongoDB
const syncGitHubCommits = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const { repositoryId } = req.body;

    if (!repositoryId) {
      return res.status(400).json({
        message: "Repository ID is required",
      });
    }

    // Fetch commits from GitHub
    const commits = await getCommitsFromGitHub(owner, repo);

    // Save commits in MongoDB
    const syncedCommits = await syncCommits(
      commits,
      repositoryId
    );

    res.status(200).json({
      message: "Commits synced successfully",
      count: syncedCommits.length,
      commits: syncedCommits,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get commits stored for a repository
const getRepositoryCommits = async (req, res) => {
  try {
    const { repositoryId } = req.params;

    const commits = await getCommitsByRepository(repositoryId);

    res.status(200).json({
      commits,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  syncGitHubCommits,
  getRepositoryCommits,
};
