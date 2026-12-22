const {
    getPullRequestsFromGitHub,
} = require("../services/github.service");

const {
    syncPullRequests,getPullRequestsByRepository
} = require("../services/pullRequest.service");

const Repository = require("../models/Repository");


const syncGitHubPullRequests = async (req, res) => {
    try {
        const { owner, repo } = req.params;
        const { repositoryId } = req.body;

        // 1. Check if repository exists in MongoDB
        const repository = await Repository.findById(repositoryId);

        if (!repository) {
            return res.status(404).json({
                message: "Repository not found in database",
            });
        }

        // 2. Fetch PRs from GitHub
        const pullRequests = await getPullRequestsFromGitHub(
            owner,
            repo
        );

        // 3. Save/update PRs in MongoDB
        const syncedPullRequests = await syncPullRequests(
            pullRequests,
            repository._id
        );

        return res.status(200).json({
            message: "Pull requests synced successfully",
            count: syncedPullRequests.length,
            pullRequests: syncedPullRequests,
        });

    } catch (error) {
        console.error("Pull Request sync error:", error);

        return res.status(500).json({
            message: "Failed to sync pull requests",
            error: error.message,
        });
    }
};

const getRepositoryPullRequests= async(req,res)=>{
    try{
        const { repositoryId} = req.params;
        const pullRequests= await getPullRequestsByRepository(repositoryId);

        return res.status(200).json({
            pullRequests,
        })
    }catch(error){
        console.error("Get pull Request Error: ",error);

        return res.status(500).json({
            message:"Failed to get pull requests",
            error:error.message,
        })
    }
}


module.exports = {
    syncGitHubPullRequests,
    getRepositoryPullRequests
};