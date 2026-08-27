const User=require("../models/User")

const createUser=async(req,res)=>{
    try{
        const{username,email,name}=req.body;

        const user=await User.create({
            username,
            email,
            name,
        });

        res.status(201).json({
            message:"User created successfully",
            user
        });
    }catch(error){
        res.status(500).json({
            message:"Failed to create user",
            error:error.message,
        })
    }

}

const getCurrentUser=async(req,res)=>{
    try{
        const user=await User.findOne({
            username:"nidhish2211"
        })
        if(!user){
            return res.status(404).json({
                message:"user not found"
            })
        }
        res.status(200).json(user)
    }catch(error){
        res.status(500).json({
            message:"Unable to fetch user",
            error:error.message,
        })
    }
}

module.exports={createUser,getCurrentUser};