import { connectDB } from "@/lib/mongodb";
import Task from "@/models/Task";

// GET all tasks
export async function GET() {
  await connectDB();
  const tasks = await Task.find({});
  return Response.json(tasks);
}

// POST create a task
export async function POST(req) {
  await connectDB();
  const body = await req.json();
  const newTask = await Task.create(body);
  return Response.json(newTask);
}
