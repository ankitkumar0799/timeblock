
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function Badge({status}){
  const cls = status==="Completed" ? "bg-green-600 text-green-100" : "bg-red-600 text-red-100";
  return <span className={`badge ${cls}`}>{status}</span>;
}

export default function Dashboard(){
  const [tasks,setTasks]=useState([]);
  const [title,setTitle]=useState("");
  const [block,setBlock]=useState("Morning");
  const [loading,setLoading]=useState(true);
  const router = useRouter();

  useEffect(()=>{
    const token = localStorage.getItem("token");
    if(!token){ router.push("/login"); return; }
    fetchTasks();
  },[]);

  async function fetchTasks(){
    setLoading(true);
    const token = localStorage.getItem("token");
    const res = await fetch("/api/tasks",{ headers:{ Authorization: `Bearer ${token}` }});
    const data = await res.json();
    setTasks(data);
    setLoading(false);
  }

  async function addTask(e){
    e.preventDefault();
    const token = localStorage.getItem("token");
    await fetch("/api/tasks",{
      method:"POST",
      headers:{ "Content-Type":"application/json", Authorization:`Bearer ${token}` },
      body: JSON.stringify({ title, block })
    });
    setTitle("");
    await fetchTasks();
  }

  async function completeTask(id){
    const token = localStorage.getItem("token");
    await fetch(`/api/tasks/${id}`,{
      method:"PATCH",
      headers:{ "Content-Type":"application/json", Authorization:`Bearer ${token}` },
      body: JSON.stringify({ status:"Completed" })
    });
    await fetchTasks();
  }

  async function deleteTask(id){
    const token = localStorage.getItem("token");
    await fetch(`/api/tasks/${id}`,{ method:"DELETE", headers:{ Authorization:`Bearer ${token}` } });
    await fetchTasks();
  }

  const completed = tasks.filter(t=>t.status==="Completed").length;
  const pending = tasks.length - completed;

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-blue-400">📋 Dashboard</h1>
          <button onClick={()=>{localStorage.removeItem('token'); router.push('/login')}} className="btn bg-gray-700 hover:bg-gray-600">Logout</button>
        </header>

        <div className="grid grid-cols-2 gap-4">
          <div className="card p-4">
            <p className="text-gray-400 text-sm">Completed</p>
            <p className="text-2xl font-bold text-green-400">{completed}</p>
          </div>
          <div className="card p-4">
            <p className="text-gray-400 text-sm">Pending</p>
            <p className="text-2xl font-bold text-red-400">{pending}</p>
          </div>
        </div>

        <form onSubmit={addTask} className="card p-4 flex gap-2">
          <input className="input flex-1" placeholder="Task title..." value={title} onChange={e=>setTitle(e.target.value)} />
          <select className="input !w-40" value={block} onChange={e=>setBlock(e.target.value)}>
            <option>Morning</option><option>Afternoon</option><option>Evening</option><option>Night</option>
          </select>
          <button className="btn btn-primary">Add Task</button>
        </form>

        <section className="card p-4">
          <h2 className="text-xl font-semibold mb-3">My Tasks</h2>
          {loading ? <p>Loading...</p> : tasks.length===0 ? <p className="text-gray-400">No tasks yet.</p> : (
            <ul className="space-y-3">
              {tasks.map(t=>(
                <li key={t._id} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{t.title}</p>
                    <p className="text-xs text-gray-400">{t.block}</p>
                    <Badge status={t.status} />
                  </div>
                  <div className="flex gap-2">
                    {t.status!=="Completed" && (
                      <button onClick={()=>completeTask(t._id)} className="btn bg-green-500 hover:bg-green-600 text-sm">Mark Done</button>
                    )}
                    <button onClick={()=>deleteTask(t._id)} className="btn bg-red-500 hover:bg-red-600 text-sm">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
