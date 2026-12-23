const {getIssuesFromGitHub} = require("../services/github.service");
const {syncIssues,getIssuesByRepository,getAllIssues} = require("../services/issue.service");

const syncGitHubIssues = async(req,res)=>{
    try{
        const {owner,repo} = req.params;
        const {repositoryId} = req.body;

        if(!repositoryId){
            return res.status(400).json({message:"repositoryId is required"});
        }

        const issues = await getIssuesFromGitHub(owner,repo);
        const syncedIssues= await syncIssues(issues,repositoryId);

        return res.status(200).json(
            {
                message:"Issues synced successfully",
                count:syncedIssues.length,
                issues:syncedIssues
            }
        )
    }catch(error){
        res.status(500).json({message:error.message})
    }
};

const getRepositoryIssues = async(req,res)=>{
    try{
        const {repositoryId} = req.params;
        const issues = await getIssuesByRepository(repositoryId);
        res.status(200).json({issues});

    }catch(error){
        res.status(500).json({message:error.message});
    }
};

const getAllIssuesController = async(req,res)=>{
    try{
        const issues = await getAllIssues();
        res.status(200).json({issues});
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

module.exports={
    syncGitHubIssues,
    getRepositoryIssues,
    getAllIssuesController
};
