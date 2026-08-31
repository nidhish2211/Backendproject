const mongoose=require('mongoose')

const pullRequestSchema = new mongoose.Schema(
  {
    githubId: {
      type: String,
      required: true,
      unique: true,
    },

    number: {
      type: Number,
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    body: {
      type: String,
      default: "",
    },

    state: {
      type: String,
      enum: ["open", "closed"],
      required: true,
    },

    author: {
      login: {
        type: String,
        required: true,
      },

      avatarUrl: {
        type: String,
        default: "",
      },
    },

    repository: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repository",
      required: true,
    },

    githubUrl: {
      type: String,
      required: true,
    },

    createdAtGitHub: {
      type: Date,
      required: true,
    },

    updatedAtGitHub: {
      type: Date,
      required: true,
    },

    mergedAt: {
      type: Date,
      default: null,
    },

    closedAt: {
      type: Date,
      default: null,
    },

    additions: {
      type: Number,
      default: 0,
    },

    deletions: {
      type: Number,
      default: 0,
    },

    changedFiles: {
      type: Number,
      default: 0,
    },

    draft: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const pullRequest=mongoose.model("PullRequest",pullRequestSchema);

module.exports=pullRequest