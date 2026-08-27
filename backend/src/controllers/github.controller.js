const {getRepositoryFromGitHub}=require('../services/github.service')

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

module.exports={getGitHubRepository}