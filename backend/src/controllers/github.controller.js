const {getRepositoryFromGitHub}=require('../services/github.service')
const {getPullRequestFromGitHub}=require('../services/github.service')

const getGitHubRepository=async(req,res)=>{
    try{
        const {owner,repo}=req.params;
        const repository=await getRepositoryFromGitHub(owner,repo)
        res.status(200).json({
            repository,
        })
    }catch(error){
        res.status(500).json({
            message:"Failed to fetch repository from GitHub",
            error:error.message
        })
    }
}

const getGitHubPullRequest=async(req,res)=>{
    try{
        const {owner,repo}=req.params
        const pullRequests=await getPullRequestFromGitHub(owner,repo)

        return res.status(200).json({pullRequests})
    }catch(error){
        console.log("GitHub PR Error: ",error)
        return res.status(500).json({
            message:"Failed to fetch pull Requests from Github",
            error:error.message
        })
    }
}

module.exports={getGitHubRepository,getGitHubPullRequest}