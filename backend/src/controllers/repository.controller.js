const Repository=require("../models/Repository")
const repositoryService=require('../services/repository.service')
const { syncRepository } = require("../services/repository.service");

const syncGitHubRepository = async (req, res) => {
    try {
        const { owner, repo, userId } = req.body;

        if (!owner || !repo || !userId) {
            return res.status(400).json({
                message: "owner, repo and userId are required"
            });
        }

        const result = await syncRepository(owner, repo, userId);

        return res.status(result.created ? 201 : 200).json({
            message: result.created
                ? "Repository synced successfully"
                : "Repository updated successfully",
            repository: result.repository
        });

    } catch (error) {
        console.error("Repository sync error:", error);

        return res.status(500).json({
            message: "Failed to sync repository",
            error: error.message
        });
    }
};



const createRepository=async(req,res)=>{
    try {
        const {
          githubId,
          name,
          fullName,
          description,
          owner,
          language,
          stars,
          openIssues,
          openPullRequests,
          userId,
        } = req.body;
    
        const repository = await repositoryService.createRepository({
          githubId,
          name,
          fullName,
          description,
          owner,
          language,
          stars,
          openIssues,
          openPullRequests,
          user: userId,
        });
    
        res.status(201).json({
          message: "Repository created successfully",
          repository,
        });
    }catch (error) {
        res.status(500).json({
          message: "Failed to create repository",
          error: error.message,
        });
    }
}

const getRepositories=async(req,res)=>{
    try{
        const repositories=await repositoryService.getRepositories();
        res.status(200).json({
            repositories,
        })
    }catch(error){
        res.status(500).json({
            message:"Unable to get Repositories",
            error:error.message,
        })

    }
}

const getRepositoryById=async(req,res)=>{
    try{
        const repository=await repositoryService.getRepositoryById(req.params.id);

        if(!repository){
            res.status(404).json({
                message:"repository not found"
            })
        }

        res.status(200).json({repository})
    }catch(error){
        res.status(500).json({
            message:"Failed to fetch reppository",
            error:error.message,
        })
    }
}

module.exports={createRepository,getRepositories,getRepositoryById,syncGitHubRepository}