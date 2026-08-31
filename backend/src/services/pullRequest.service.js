const PullRequest = require("../models/PullRequest");

const syncPullRequests = async (pullRequests, repositoryId) => {
    const syncedPullRequests = [];

    for (const pr of pullRequests) {
        const pullRequestData = {
            githubId: String(pr.id),
            number: pr.number,
            title: pr.title,
            body: pr.body || "",
            state: pr.state,

            author: {
                login: pr.user.login,
                avatarUrl: pr.user.avatar_url,
            },

            repository: repositoryId,

            githubUrl: pr.html_url,

            createdAtGitHub: pr.created_at,
            updatedAtGitHub: pr.updated_at,
            mergedAt: pr.merged_at,
            closedAt: pr.closed_at,

            additions: pr.additions || 0,
            deletions: pr.deletions || 0,
            changedFiles: pr.changed_files || 0,

            draft: pr.draft || false,
        };

        const pullRequest = await PullRequest.findOneAndUpdate(
            { githubId: String(pr.id) },
            pullRequestData,
            {
                new: true,
                upsert: true,
                runValidators: true,
            }
        );

        syncedPullRequests.push(pullRequest);
    }

    return syncedPullRequests;
};

const getPullRequestsByRepository = async (repositoryId) => {
    return PullRequest.find({
        repository: repositoryId,
    }).sort({
        createdAtGitHub: -1,
    });
};

module.exports = {
    syncPullRequests,
    getPullRequestsByRepository,
};