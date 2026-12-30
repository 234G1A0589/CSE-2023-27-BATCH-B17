import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api,logout } from "./api";

export default function LiveDashboard() {
  const [user,setUser]=useState(null), [error,setError]=useState(""), [result,setResult]=useState(null);
  const [path,setPath]=useState("dashboard/"), [method,setMethod]=useState("GET"), [body,setBody]=useState("{}");
  const [busy,setBusy]=useState(false);
  const nav=useNavigate();
  useEffect(()=>{api("me/").then(setUser).catch(e=>setError(e.message));},[]);
  async function run(e) {
    e.preventDefault();setError("");setBusy(true);
    try { setResult(await api(path,{method,body:method==="GET"?undefined:JSON.parse(body)})); }
    catch(e){setError(e.message);} finally{setBusy(false);}
  }
  const links=user?.role==="student"?["dashboard/","my-assignments/","questions/","submissions/","analysis/"]:["dashboard/","users/","questions/","assessments/","submissions/","benchmarks/"];
  return <main style={{maxWidth:920,margin:"30px auto",padding:24,fontFamily:"system-ui",color:"#182130"}}>
    <h1 style={{fontSize:26,fontWeight:"bold"}}>CodePulse SRIT | Live API integration</h1>
    <p>This is a live backend test screen. Existing prototype screens remain separate.</p>
    {user ? <><p>Signed in: {user.full_name} ({user.role})</p><button style={{marginRight:12,textDecoration:"underline"}} onClick={()=>nav("/"+user.role+"/dashboard")}>Browse original UI prototype (demo data)</button><button onClick={async()=>{try{await logout();}finally{nav("/");}}}>Log out</button></> : <button onClick={()=>nav("/")}>Return to login</button>}
    <div style={{display:"flex",gap:8,flexWrap:"wrap",margin:"18px 0"}}>{links.map(p=><button key={p} style={{border:"1px solid #999",padding:7,borderRadius:5}} onClick={()=>{setPath(p);setMethod("GET");}}>{p}</button>)}</div>
    <form onSubmit={run} style={{display:"grid",gap:10}}>
      <label>Method <select value={method} onChange={e=>setMethod(e.target.value)}>{["GET","POST","PUT","PATCH","DELETE"].map(m=><option key={m}>{m}</option>)}</select></label>
      <label>API path <input style={{border:"1px solid #999",width:"75%",padding:6}} value={path} onChange={e=>setPath(e.target.value)}/></label>
      {method!=="GET" && <textarea style={{border:"1px solid #999",minHeight:100,fontFamily:"monospace"}} value={body} onChange={e=>setBody(e.target.value)}/>}
      <button type="submit" disabled={busy||!user} style={{background:"#173c65",color:"white",padding:10,borderRadius:5}}>{busy?"Working…":"Call API"}</button>
    </form>
    {error && <p role="alert" style={{color:"#a41b22"}}>{error}</p>}
    {result!==null && <pre style={{whiteSpace:"pre-wrap",background:"#f3f5f7",padding:16,overflow:"auto"}}>{JSON.stringify(result,null,2)}</pre>}
  </main>;
}
