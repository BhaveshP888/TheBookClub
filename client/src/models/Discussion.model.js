import mongoose from "mongoose";

const discussionSchema = new mongoose.Schema(
  {
    bookId: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    replies: [
      {
        userId: String,
        content: String,
        createdAt: Date,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Discussion ||
  mongoose.model("Discussion", discussionSchema);
