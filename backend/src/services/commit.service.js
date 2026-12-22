const Commit = require("../models/Commit");

// Save or update commits in MongoDB
const syncCommits = async (commits, repositoryId) => {
  const syncedCommits = [];

  for (const commit of commits) {
    const commitData = {
      githubId: commit.sha,

      message: commit.commit.message,

      author: {
        name: commit.commit.author?.name || "",
        email: commit.commit.author?.email || "",
        login: commit.author?.login || "",
        avatarUrl: commit.author?.avatar_url || "",
      },

      committedAt: commit.commit.author?.date,

      githubUrl: commit.html_url,

      repository: repositoryId,
    };

    const savedCommit = await Commit.findOneAndUpdate(
      {
        githubId: commit.sha,
        repository: repositoryId,
      },
      commitData,
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    syncedCommits.push(savedCommit);
  }

  return syncedCommits;
};

// Get commits belonging to a repository
const getCommitsByRepository = async (repositoryId) => {
  return Commit.find({ repository: repositoryId })
    .sort({ committedAt: -1 });
};

module.exports = {
  syncCommits,
  getCommitsByRepository,
};
