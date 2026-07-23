"use client";
import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";
import {Area,AreaChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from "recharts";
import {Bell,Bot,Building2,CalendarDays,ChevronRight,Command,FileText,LayoutDashboard,MessageSquare,Send,Settings,Users,Zap} from "lucide-react";
import {api,money,useStore} from "@/lib/store";

const chart=[{m:"Feb",v:72},{m:"Mar",v:81},{m:"Apr",v:78},{m:"May",v:96},{m:"Jun",v:111},{m:"Jul",v:128}];

export default function Dashboard(){
  const router=useRouter(),user=useStore(s=>s.user),logout=useStore(s=>s.logout);
  const [data,setData]=useState<any>(null),[prompt,setPrompt]=useState("Analyse project risk and recommend priorities"),[answer,setAnswer]=useState<any>(null),[busy,setBusy]=useState(false);
  useEffect(()=>{if(!user){router.push("/login");return}api("/dashboard").then(setData).catch(()=>router.push("/login"))},[user,router]);
  async function ask(){setBusy(true);try{setAnswer(await api("/ai/agent",{method:"POST",body:JSON.stringify({prompt})}))}finally{setBusy(false)}}
  if(!data)return <main className="grid min-h-screen place-items-center"><div className="text-white/50">Initialising AETHER OS…</div></main>;
  return <main className="min-h-screen bg-[#06070b]">
    <div className="grid min-h-screen lg:grid-cols-[240px_1fr]">
      <aside className="border-r border-white/10 bg-[#090a10] p-5">
        <div className="flex items-center gap-3 font-black tracking-[.18em]"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-300 text-black">A</span>AETHER</div>
        <div className="mt-10 space-y-2">
          {[[LayoutDashboard,"Overview"],[Building2,"Organisation"],[Users,"Teams"],[CalendarDays,"Projects"],[MessageSquare,"Communication"],[FileText,"Reports"],[Bot,"AI Agents"],[Settings,"Settings"]].map(([I,t]:any,i)=><button key={t} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm ${i===0?"bg-white/10 text-white":"text-white/45 hover:bg-white/5 hover:text-white"}`}><I size={17}/>{t}</button>)}
        </div>
        <div className="glass mt-10 rounded-[24px] p-4"><span className="text-xs text-cyan-300">AETHER STATUS</span><p className="mt-3 text-sm">All intelligence systems operational.</p><p className="mt-2 text-xs text-emerald-300">● 8 agents active</p></div>
      </aside>

      <section className="min-w-0">
        <header className="flex h-20 items-center justify-between border-b border-white/10 px-5 md:px-8">
          <div><p className="text-xs text-white/35">EXECUTIVE COMMAND CENTER</p><h1 className="mt-1 text-xl font-bold">Good morning, {user?.name}.</h1></div>
          <div className="flex items-center gap-2"><button className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10"><Bell size={17}/></button><button onClick={()=>{logout();router.push("/")}} className="btn-soft">Sign out</button></div>
        </header>

        <div className="p-5 md:p-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[["Revenue",money(data.metrics.revenue)],["Growth",`${data.metrics.growth}%`],["Customers",data.metrics.customers.toLocaleString()],["AI savings",money(data.metrics.aiSavings)]].map(([a,b])=><div className="glass card-hover rounded-[26px] p-5" key={a}><span className="text-xs text-white/40">{a}</span><b className="mt-4 block text-3xl">{b}</b><p className="mt-3 text-xs text-emerald-300">↗ Positive signal</p></div>)}
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[1.15fr_.85fr]">
            <div className="glass rounded-[30px] p-6"><div className="flex items-center justify-between"><div><span className="text-xs text-white/35">REVENUE INTELLIGENCE</span><h3 className="mt-2 text-xl font-bold">Momentum and forecast</h3></div><span className="rounded-full bg-emerald-300/10 px-3 py-1 text-xs text-emerald-300">+18.7%</span></div><div className="mt-6 h-72"><ResponsiveContainer><AreaChart data={chart}><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b5cf6" stopOpacity={.55}/><stop offset="1" stopColor="#8b5cf6" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="rgba(255,255,255,.05)"/><XAxis dataKey="m" stroke="#666"/><YAxis stroke="#666"/><Tooltip/><Area type="monotone" dataKey="v" stroke="#67e8f9" fill="url(#area)"/></AreaChart></ResponsiveContainer></div></div>

            <div className="glass rounded-[30px] p-6">
              <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-300 text-black"><Bot/></span><div><h3 className="font-bold">AETHER Intelligence</h3><p className="text-xs text-emerald-300">● Connected to company context</p></div></div>
              <div className="mt-5 min-h-36 rounded-2xl bg-black/25 p-4 text-sm leading-6 text-white/60">{answer?.answer||"Ask for strategic analysis, forecasts, project risk or marketing recommendations."}</div>
              <div className="mt-4 flex gap-2"><input value={prompt} onChange={e=>setPrompt(e.target.value)} className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 outline-none"/><button onClick={ask} className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-black"><Send size={17}/></button></div>
              {busy&&<p className="mt-3 text-xs text-cyan-300">Synthesising organisational intelligence…</p>}
            </div>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[1.3fr_.7fr]">
            <div className="glass overflow-auto rounded-[30px] p-6"><div className="flex items-center justify-between"><h3 className="text-xl font-bold">Strategic projects</h3><button className="btn-soft">New project</button></div><table className="mt-5 w-full min-w-[700px] text-left text-sm"><thead className="text-white/35"><tr><th className="py-3">Project</th><th>Owner</th><th>Progress</th><th>Budget</th><th>Status</th></tr></thead><tbody>{data.projects.map((p:any)=><tr key={p.id} className="border-t border-white/10"><td className="py-4 font-medium">{p.name}</td><td className="text-white/55">{p.owner}</td><td><div className="h-2 w-28 rounded-full bg-white/10"><div className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-300" style={{width:`${p.progress}%`}}/></div></td><td>{money(p.budget)}</td><td><span className={`rounded-full px-3 py-1 text-xs ${p.status==="At risk"?"bg-red-300/10 text-red-300":"bg-cyan-300/10 text-cyan-200"}`}>{p.status}</span></td></tr>)}</tbody></table></div>
            <div className="glass rounded-[30px] p-6"><h3 className="text-xl font-bold">Live intelligence</h3><div className="mt-5 space-y-3">{data.notifications.map((n:any)=><div key={n.id} className="flex gap-3 rounded-2xl border border-white/10 p-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Zap size={15}/></span><div><b className="text-sm">{n.title}</b><p className="mt-1 text-xs text-white/35">{n.time}</p></div></div>)}</div></div>
          </div>
        </div>
      </section>
    </div>
  </main>
}
