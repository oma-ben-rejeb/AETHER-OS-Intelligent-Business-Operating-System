"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {api,useStore} from "@/lib/store";
export default function Login(){
  const setAuth=useStore(s=>s.setAuth);const router=useRouter();const [error,setError]=useState("");
  async function submit(e:any){e.preventDefault();const f=new FormData(e.currentTarget);try{const d=await api("/auth/login",{method:"POST",body:JSON.stringify({email:f.get("email"),password:f.get("password")})});setAuth(d.user,d.token);router.push("/dashboard")}catch(x:any){setError(x.message)}}
  return <main className="grid min-h-screen place-items-center px-5"><form onSubmit={submit} className="glass w-full max-w-md rounded-[34px] p-8"><Link href="/" className="text-xs tracking-[.2em] text-cyan-300">AETHER ID</Link><h1 className="mt-4 text-4xl font-black">Enter the operating system.</h1><input name="email" defaultValue="admin@aether.demo" className="mt-8 w-full rounded-2xl border border-white/10 bg-white/5 p-4 outline-none"/><input name="password" type="password" defaultValue="admin123" className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 p-4 outline-none"/>{error&&<p className="mt-3 text-sm text-red-300">{error}</p>}<button className="btn-primary mt-5 w-full">Sign in</button><p className="mt-5 text-xs leading-5 text-white/35">Demo: admin@aether.demo / admin123</p></form></main>
}
