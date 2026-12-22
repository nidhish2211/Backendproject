const mongoose = require("mongoose");

const commitSchema = new mongoose.Schema(
  {
    githubId: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    author: {
      name: String,
      email: String,
      login: String,
      avatarUrl: String,
    },

    committedAt: {
      type: Date,
      required: true,
    },

    githubUrl: {
      type: String,
      required: true,
    },

    repository: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repository",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate commits within the same repository
commitSchema.index(
  { githubId: 1, repository: 1 },
  { unique: true }
);

module.exports = mongoose.model("Commit", commitSchema);