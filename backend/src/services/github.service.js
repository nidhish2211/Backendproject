const GITHUB_API_URL='https://api.github.com'

const githubRequest=async(endpoint)=>{
    const response=await fetch(`${GITHUB_API_URL}${endpoint}`,{
        headers:{
            Accept:'application/vnd.github+json',
            Authorization:`Bearer ${process.env.GITHUB_TOKEN}`,
            "X-GitHub-Api-Version":"2026-03-10"
        }
    })

    if(!response.ok){
        const errorData=await response.json()

        throw new Error(errorData.message || `GitHub API error: ${response.status}`)
    }
    return response.json()

}

const getRepositoryFromGitHub=async(owner,repo)=>{
    return githubRequest(`/repos/${owner}/${repo}`)
}

const getPullRequestsFromGitHub=async(owner,repo)=>{
    return githubRequest(`/repos/${owner}/${repo}/pulls?state=all&per_page=100`);
}

const getIssuesFromGitHub=async(owner,repo)=>{
    const issues = await githubRequest(`/repos/${owner}/${repo}/issues?state=all&per_page=100`);

    return issues.filter(issue => !issue.pull_request);
}

const getCommitsFromGitHub = async(owner,repo)=>{
    return githubRequest(`/repos/${owner}/${repo}/commits?per_page=100`);
}


module.exports={getRepositoryFromGitHub,getPullRequestsFromGitHub,getIssuesFromGitHub,getCommitsFromGitHub}