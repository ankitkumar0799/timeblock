
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [err,setErr]=useState("");
  const router = useRouter();
  async function onSubmit(e){
    e.preventDefault(); setErr("");
    const res = await fetch("/api/auth/login",{ method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password}) });
    const data = await res.json();
    if(res.ok){ localStorage.setItem("token", data.token); router.push("/dashboard"); }
    else { setErr(data.error||"Login failed"); }
  }
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-green-400 mb-6 text-center">Login</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <input className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button className="btn bg-green-500 hover:bg-green-600 w-full">Login</button>
        </form>
        <p className="text-sm text-gray-400 mt-4 text-center">New here? <Link className="link" href="/signup">Create account</Link></p>
      </div>
    </main>
  );
}
