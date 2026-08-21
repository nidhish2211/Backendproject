const mongoose = require("mongoose");

const repositorySchema = new mongoose.Schema(
  {
    githubId: {
      type: String,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    owner: {
      type: String,
      required: true,
    },

    language: {
      type: String,
      default: null,
    },

    stars: {
      type: Number,
      default: 0,
    },

    openIssues: {
      type: Number,
      default: 0,
    },

    openPullRequests: {
      type: Number,
      default: 0,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Repository = mongoose.model("Repository", repositorySchema);

module.exports = Repository;

