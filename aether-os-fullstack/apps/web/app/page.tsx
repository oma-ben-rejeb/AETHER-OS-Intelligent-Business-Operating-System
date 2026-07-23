"use client";
import {motion} from "framer-motion";
import Link from "next/link";
import {ArrowRight,BarChart3,Bot,BrainCircuit,Building2,CheckCircle2,Globe2,Layers3,ShieldCheck,Sparkles,Zap} from "lucide-react";
import Nav from "@/components/Nav";
import HeroScene from "@/components/HeroScene";

const modules=[
  [BarChart3,"Executive Intelligence","Real-time KPIs, forecasts and strategic signals."],
  [BrainCircuit,"AI Agent Network","Specialised agents for finance, sales, marketing and operations."],
  [Layers3,"Unified Operations","Projects, teams, customers and workflows in one system."],
  [ShieldCheck,"Enterprise Control","Role-based access, governance and auditable decisions."]
];

export default function Home(){
  return <main>
    <Nav/>
    <section className="aurora grid-bg relative min-h-screen overflow-hidden pt-20">
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-8 px-5 py-16 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-xs text-cyan-200">
            <Sparkles size={14}/> The AI-native operating system for modern companies
          </motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.1}} className="text-gradient display max-w-4xl text-6xl font-black leading-[.92] tracking-[-.075em] md:text-8xl">
            Your company, thinking as one.
          </motion.h1>
          <motion.p initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.2}} className="mt-7 max-w-xl text-lg leading-8 text-white/55">
            AETHER unifies strategy, operations, analytics and AI agents inside one cinematic business command system.
          </motion.p>
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.3}} className="mt-9 flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn-primary">Enter AETHER <ArrowRight size={17}/></Link>
            <a href="#platform" className="btn-soft">Explore platform</a>
          </motion.div>
          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4">
            <div><b className="text-2xl">18.7%</b><p className="mt-1 text-xs text-white/35">Growth signal</p></div>
            <div><b className="text-2xl">24/7</b><p className="mt-1 text-xs text-white/35">AI orchestration</p></div>
            <div><b className="text-2xl">360°</b><p className="mt-1 text-xs text-white/35">Business visibility</p></div>
          </div>
        </div>
        <div className="h-[560px] lg:h-[720px]"><HeroScene/></div>
      </div>
    </section>

    <section id="platform" className="mx-auto max-w-7xl px-5 py-28">
      <div className="max-w-3xl"><span className="text-xs uppercase tracking-[.25em] text-cyan-300">One operating layer</span><h2 className="mt-5 text-5xl font-black tracking-[-.055em] md:text-7xl">See everything. Decide faster.</h2></div>
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {modules.map(([Icon,title,desc]:any)=><div key={title} className="glass card-hover rounded-[28px] p-6"><Icon className="text-cyan-300"/><h3 className="mt-8 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-white/45">{desc}</p></div>)}
      </div>
    </section>

    <section id="agents" className="border-y border-white/10 bg-white/[.025] py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div><span className="text-xs uppercase tracking-[.25em] text-pink-300">AETHER Agent Network</span><h2 className="mt-5 text-5xl font-black tracking-[-.055em] md:text-7xl">A team of AI specialists, always active.</h2><p className="mt-6 max-w-xl leading-8 text-white/50">Each agent understands a business domain and collaborates through shared organisational context.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["CEO Strategy Agent","Finance Intelligence","Growth & Marketing","Sales Optimisation","Customer Support","Operations Automation"].map((x,i)=><div key={x} className="glass card-hover rounded-[26px] p-5"><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/60 to-cyan-300/60 text-black"><Bot size={20}/></span><span className="text-xs text-emerald-300">● Active</span></div><h3 className="mt-8 text-lg font-bold">{x}</h3><p className="mt-2 text-sm leading-6 text-white/40">Analyses context, recommends actions and prepares executive-ready outputs.</p></div>)}
          </div>
        </div>
      </div>
    </section>

    <section id="experience" className="mx-auto max-w-7xl px-5 py-28">
      <div className="glass overflow-hidden rounded-[38px] p-8 md:p-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div><span className="text-xs uppercase tracking-[.25em] text-cyan-300">Cinematic intelligence</span><h2 className="mt-5 text-5xl font-black tracking-[-.055em]">A command center people remember.</h2><p className="mt-6 leading-8 text-white/50">Fluid motion, spatial 3D interfaces, real-time data and AI interactions turn daily operations into an exceptional digital experience.</p><Link href="/dashboard" className="btn-primary mt-8">Launch command center <Zap size={17}/></Link></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[[Globe2,"Digital twin"],[Building2,"Organisation graph"],[CheckCircle2,"Smart workflows"],[Sparkles,"Predictive UI"]].map(([I,t]:any)=><div key={t} className="rounded-[24px] border border-white/10 bg-black/25 p-6"><I className="text-violet-300"/><h3 className="mt-8 font-bold">{t}</h3></div>)}
          </div>
        </div>
      </div>
    </section>
  </main>
}
