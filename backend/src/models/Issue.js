
const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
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
      login: String,
      avatarUrl: String,
    },

    assignees: [
      {
        login: String,
        avatarUrl: String,
      },
    ],

    labels: [
      {
        name: String,
        color: String,
      },
    ],

    repository: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repository",
      required: true,
    },

    githubUrl: {
      type: String,
      required: true,
    },

    createdAtGitHub: Date,
    updatedAtGitHub: Date,
    closedAt: Date,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Issue", issueSchema);