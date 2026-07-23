"use client";
import Link from "next/link";
import {Bell,Menu,Sparkles} from "lucide-react";
export default function Nav(){
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#05050a]/70 backdrop-blur-2xl">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
      <Link href="/" className="flex items-center gap-3 font-black tracking-[.2em]">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-300 text-black">A</span>AETHER
      </Link>
      <nav className="hidden items-center gap-8 text-sm text-white/55 md:flex">
        <a href="#platform">Platform</a><a href="#agents">AI Agents</a><a href="#experience">Experience</a>
      </nav>
      <div className="flex items-center gap-2">
        <Link href="/login" className="btn-soft hidden sm:inline-flex">Sign in</Link>
        <Link href="/dashboard" className="btn-primary"><Sparkles size={16}/> Launch OS</Link>
      </div>
    </div>
  </header>
}
