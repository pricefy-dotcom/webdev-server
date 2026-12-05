import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    _id: String,
    name: String,
    number: String,
    credits: Number,
    description: String,
    image: String,
    department: String,
    startDate: Date,
    endDate: Date,
  },
  { collection: "courses" }
);
export default courseSchema;
