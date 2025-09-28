import { connectDB } from "@/lib/mongodb";
import Task from "@/models/Task";

// PATCH update task (e.g., mark as completed)
export async function PATCH(req, { params }) {
  await connectDB();
  const { id } = params;
  const body = await req.json();
  const updated = await Task.findByIdAndUpdate(id, body, { new: true });
  return Response.json(updated);
}

// DELETE remove a task
export async function DELETE(req, { params }) {
  await connectDB();
  const { id } = params;
  await Task.findByIdAndDelete(id);
  return Response.json({ success: true });
}
