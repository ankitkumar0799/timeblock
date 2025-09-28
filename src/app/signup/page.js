
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function SignupPage(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [err,setErr]=useState("");
  const router = useRouter();
  async function onSubmit(e){
    e.preventDefault(); setErr("");
    const res = await fetch("/api/auth/signup",{ method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password}) });
    if(res.ok) router.push("/login"); else { const d=await res.json(); setErr(d.error||"Signup failed"); }
  }
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-blue-400 mb-6 text-center">Create Account</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <input className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button className="btn btn-primary w-full">Sign Up</button>
        </form>
        <p className="text-sm text-gray-400 mt-4 text-center">Already have an account? <Link className="link" href="/login">Login</Link></p>
      </div>
    </main>
  );
}
