const Issue = require("../models/Issue");

const syncIssues = async(issues,repositoryId)=>{
    const syncedIssues=[];

    for(const issue of issues){
        const IssueData={
            githubId:String(issue.id),
            number:issue.number,
            title:issue.title,
            body:issue.body || "",
            state:issue.state,

            author:{
                login:issue.user.login,
                avatarUrl:issue.user.avatar_url
            },

            assignees:(issue.assignees || []).map((assignee)=>({
                login:assignee.login,
                avatarUrl:assignee.avatar_url
            })),

            labels:(issue.labels || []).map((label)=>({
                name:label.name,
                color:label.color
            })),

            repository:repositoryId,
            githubUrl:issue.html_url,
            createdAtGitHub:issue.created_at,
            updatedAtGitHub:issue.updated_at,
            closedAt:issue.closed_at,
        }

        const savedIssue= await Issue.findOneAndUpdate(
            {githubId:String(issue.id)},
            IssueData,
            {
                new:true,
                upsert:true,
                runValidators:true
            }
        );

        syncedIssues.push(savedIssue);
    }

    return syncedIssues;
};

const getIssuesByRepository = async(repositoryId)=>{
    return Issue.find({repository:repositoryId})
        .sort({createdAtGitHub:-1});
};

// NEW: Fetch issues across all repositories
const getAllIssues = async()=>{
    return Issue.find()
        .sort({createdAtGitHub:-1});
};

module.exports={
    syncIssues,
    getIssuesByRepository,
    getAllIssues
};