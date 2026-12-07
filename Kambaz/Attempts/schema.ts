import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    question: String,
    answer: String,
    correct: Boolean,
  },
  { _id: false }
);

const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    attempt: Number,
    score: Number,
    answers: [answerSchema],
    submittedAt: Date,
  },
  { collection: "attempts" }
);
export default attemptSchema;
