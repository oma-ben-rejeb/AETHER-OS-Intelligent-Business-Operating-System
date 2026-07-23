type DB = any;
export function runAetherAgent(prompt:string, db:DB){
  const q = prompt.toLowerCase();
  const projects = db.projects || [];
  const metrics = db.metrics || {};
  const atRisk = projects.filter((p:any)=>p.status === "At risk");
  if(q.includes("revenue") || q.includes("forecast")){
    return {
      title:"Revenue Intelligence",
      answer:`Current annualised revenue is €${Number(metrics.revenue).toLocaleString()}. Growth is ${metrics.growth}%. Based on current momentum, the next strategic move is to increase conversion by improving enterprise onboarding and expanding the highest-performing acquisition channels.`,
      actions:["Build 90-day forecast","Generate executive report","Create growth plan"]
    };
  }
  if(q.includes("risk") || q.includes("project")){
    return {
      title:"Project Risk Analysis",
      answer: atRisk.length
        ? `${atRisk.length} project requires immediate attention: ${atRisk.map((p:any)=>p.name).join(", ")}. The main recommendation is to add an executive review checkpoint and redistribute delivery capacity.`
        : "No critical project risk is currently detected.",
      actions:["Create mitigation plan","Notify project owner","Generate risk report"]
    };
  }
  if(q.includes("marketing")){
    return {
      title:"Marketing Agent",
      answer:"The strongest campaign concept is an enterprise transformation narrative focused on operational clarity, measurable AI savings and faster decision-making. I recommend a three-stage funnel: insight report, interactive assessment and executive demo.",
      actions:["Generate campaign","Write landing page","Create content calendar"]
    };
  }
  return {
    title:"AETHER Intelligence",
    answer:`I analysed ${projects.length} active projects, current growth, customer signals and operational data. The highest-value priorities are improving project delivery confidence, protecting conversion momentum and scaling AI-assisted workflows.`,
    actions:["Analyse revenue","Review project risk","Create strategy"]
  };
}
