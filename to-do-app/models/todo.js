import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
  title: String,
  content: String,
  deadLine: Date
});

// Fix: use mongoose.models
export default mongoose.models.Todo || mongoose.model("Todo", TodoSchema);
