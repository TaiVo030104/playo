const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: false,
    },
    skill: {
      type: String,
    },
    noOfGames: {
      type: Number,
      default: 0,
    },
    playpals: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    sports: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
