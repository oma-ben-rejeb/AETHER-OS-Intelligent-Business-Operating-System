import express from "express";
import cors from "cors";
import morgan from "morgan";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { nanoid } from "nanoid";
import { readDB, writeDB } from "./db.js";
import { runAetherAgent } from "./ai.js";

const app = express();
const PORT = Number(process.env.PORT || 4000);
const SECRET = process.env.JWT_SECRET || "aether-demo-secret";

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const publicUser = ({password, ...rest}:any) => rest;

function auth(role?:string){
  return (req:any,res:any,next:any)=>{
    try{
      const token=(req.headers.authorization||"").replace("Bearer ","");
      req.user=jwt.verify(token,SECRET);
      if(role && req.user.role!==role) return res.status(403).json({message:"Forbidden"});
      next();
    }catch{
      res.status(401).json({message:"Authentication required"});
    }
  };
}

app.get("/api/health",(_,res)=>res.json({ok:true,service:"AETHER OS API"}));

app.post("/api/auth/login",async(req,res)=>{
  const db=readDB();
  const user=db.users.find((u:any)=>u.email.toLowerCase()===String(req.body.email||"").toLowerCase());
  if(!user) return res.status(401).json({message:"Invalid credentials"});
  const valid=user.password.startsWith("$2")
    ? await bcrypt.compare(req.body.password,user.password)
    : user.password===req.body.password;
  if(!valid) return res.status(401).json({message:"Invalid credentials"});
  if(!user.password.startsWith("$2")){
    user.password=await bcrypt.hash(user.password,10);
    writeDB(db);
  }
  const safe=publicUser(user);
  const token=jwt.sign(safe,SECRET,{expiresIn:"7d"});
  res.json({user:safe,token});
});

app.get("/api/dashboard",auth(),(req,res)=>{
  const db=readDB();
  res.json({
    metrics:db.metrics,
    projects:db.projects,
    notifications:db.notifications,
    user:req.user
  });
});

app.get("/api/projects",auth(),(_,res)=>res.json(readDB().projects));

app.post("/api/projects",auth("admin"),(req,res)=>{
  const db=readDB();
  const project={id:"pr_"+nanoid(7),progress:0,status:"On track",risk:"Low",...req.body};
  db.projects.push(project);
  writeDB(db);
  res.status(201).json(project);
});

app.patch("/api/projects/:id",auth(),(req,res)=>{
  const db=readDB();
  const p=db.projects.find((x:any)=>x.id===req.params.id);
  if(!p)return res.status(404).json({message:"Project not found"});
  Object.assign(p,req.body);
  writeDB(db);
  res.json(p);
});

app.post("/api/ai/agent",auth(),(req,res)=>{
  res.json(runAetherAgent(String(req.body.prompt||""),readDB()));
});

app.listen(PORT,()=>console.log(`AETHER API running on http://localhost:${PORT}`));
