const Repository=require("../models/Repository")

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
    
        const repository = await Repository.create({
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
        const repositories=await Repository.find()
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
        const repository=await Repository.findById(req.params.id);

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

module.exports={createRepository,getRepositories,getRepositoryById}