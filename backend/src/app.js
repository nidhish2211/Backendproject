const express= require('express');
const cors=require('cors');

const userRoutes=require("./routes/user.routes")
const repositoryRoutes=require("./routes/repository.routes")
const githubRoutes=require("./routes/github.routes")
const pullRequestRoutes=require("./routes/pullRequest.routes")
const issueRoutes=require("./routes/issue.routes")
const commitRoutes = require("./routes/commit.routes");

const app=express();

app.use(cors());
app.use(express.json());

app.get('/api/health',(req,res)=>{
    res.status(200).json({
        status:'ok',
        service:'devpulse-api'
    })
})


app.use('/api/users',userRoutes);
app.use('/api/repositories',repositoryRoutes)
app.use('/api/github',githubRoutes)
app.use('/api/pull-requests',pullRequestRoutes)
app.use("/api/issues",issueRoutes)
app.use("/api/commits", commitRoutes);

module.exports=app;