
import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: String,
  dueDate: Date,
  block: { type: String, enum: ["Morning","Afternoon","Evening","Night"], required: true },
  status: { type: String, enum: ["Pending","Completed"], default: "Pending" },
},{ timestamps:true });

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);
