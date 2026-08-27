const Repository= require('../models/Repository')
const {getRepositoryFromGitHub}=require('./github.service')

const createRepository=async(repositoryData)=>{
    const repository=await Repository.create(repositoryData);
    return repository;
};

const getRepositories=async()=>{
    const repositories=await Repository.find();
    return repositories;
}

const getRepositoryById=async(repositoryId)=>{
    const repository=await Repository.findById(repositoryId);
    return repository;
}

const syncRepository = async (owner, repo, userId) => {
    // 1. Fetch repository from GitHub
    const githubRepo = await getRepositoryFromGitHub(owner, repo);

    // 2. Prepare MongoDB data
    const repositoryData = {
        githubId: String(githubRepo.id),
        name: githubRepo.name,
        fullName: githubRepo.full_name,
        description: githubRepo.description || "",
        owner: githubRepo.owner.login,
        language: githubRepo.language,
        stars: githubRepo.stargazers_count || 0,
        openIssues: githubRepo.open_issues_count || 0,
        openPullRequests: 0,
        user: userId,
    };

    // 3. Find existing repository
    const existingRepository = await Repository.findOne({
        githubId: String(githubRepo.id),
        user: userId,
    });

    // 4. Update if it already exists
    if (existingRepository) {
        Object.assign(existingRepository, repositoryData);

        await existingRepository.save();

        return {
            repository: existingRepository,
            created: false,
        };
    }

    // 5. Otherwise create a new repository
    const repository = await Repository.create(repositoryData);

    return {
        repository,
        created: true,
    };
};

module.exports={createRepository,getRepositories,getRepositoryById,syncRepository}