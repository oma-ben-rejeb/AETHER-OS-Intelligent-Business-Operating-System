import {create} from "zustand";
type User={id:string;name:string;email:string;role:string};
type State={user:User|null;token:string;setAuth:(u:User,t:string)=>void;logout:()=>void};
export const useStore=create<State>((set)=>({
  user:typeof window!=="undefined"?JSON.parse(localStorage.getItem("aether_user")||"null"):null,
  token:typeof window!=="undefined"?localStorage.getItem("aether_token")||"": "",
  setAuth:(user,token)=>{localStorage.setItem("aether_user",JSON.stringify(user));localStorage.setItem("aether_token",token);set({user,token})},
  logout:()=>{localStorage.removeItem("aether_user");localStorage.removeItem("aether_token");set({user:null,token:""})}
}));
export async function api(path:string,options:RequestInit={}){
  const token=useStore.getState().token;
  const res=await fetch("/api"+path,{...options,headers:{"Content-Type":"application/json",...(token?{Authorization:`Bearer ${token}`}:{}) ,...(options.headers||{})}});
  const data=await res.json();
  if(!res.ok) throw new Error(data.message||"Request failed");
  return data;
}
export const money=(n:number)=>new Intl.NumberFormat("en-IE",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n);
