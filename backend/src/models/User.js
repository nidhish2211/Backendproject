const mongoose=require('mongoose');

const userSchema=new mongoose.Schema(
    {
      githubId: {
        type: String,
        unique: true,
        sparse: true,
      },
  
      username: {
        type: String,
        required: true,
        trim: true,
      },
  
      name: {
        type: String,
        trim: true,
      },
  
      email: {
        type: String,
        trim: true,
      },
  
      avatarUrl: {
        type: String,
      },
    },
    {
      timestamps: true,
    }
);

const User=mongoose.model('User',userSchema);
module.exports=User;

