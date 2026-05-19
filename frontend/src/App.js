import React, { useState } from "react";

const BACKEND = "PLACEHOLDER";

function App() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", email:"", phone:"", linkedin:"", education:"", skills:"", experience:"", projects:"", certifications:"" });
  const [resume, setResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (k, v) => setForm(f => ({...f, [k]: v}));

  const generate = async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch(`${BACKEND}/api/generate-resume`, { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.resume_html) { setResume(data.resume_html); setStep(4); }
      else setError(data.error || "Generation failed");
    } catch(e) { setError("Network error: " + e.message); }
    setLoading(false);
  };

  const inp = (label, key, ph, multi) => (
    <div style={{marginBottom:16}}>
      <label style={{display:"block",color:"#ccc",marginBottom:4,fontSize:14}}>{label}</label>
      {multi
        ? <textarea value={form[key]} onChange={e=>update(key,e.target.value)} placeholder={ph} rows={3} style={{width:"100%",padding:"10px 14px",background:"#1e1e2e",border:"1px solid #444",borderRadius:8,color:"white",fontSize:14,resize:"vertical",boxSizing:"border-box"}}/>
        : <input value={form[key]} onChange={e=>update(key,e.target.value)} placeholder={ph} style={{width:"100%",padding:"10px 14px",background:"#1e1e2e",border:"1px solid #444",borderRadius:8,color:"white",fontSize:14,boxSizing:"border-box"}}/>}
    </div>
  );

  const card = {background:"#13131f",borderRadius:16,padding:32,maxWidth:600,margin:"0 auto",boxShadow:"0 8px 40px rgba(0,0,0,0.5)"};
  const btn = (label, onClick, disabled) => (
    <button onClick={onClick} disabled={disabled} style={{padding:"12px 32px",background:disabled?"#555":"linear-gradient(135deg,#a78bfa,#7c3aed)",color:"white",border:"none",borderRadius:10,cursor:disabled?"not-allowed":"pointer",fontWeight:700,fontSize:15}}>
      {label}
    </button>
  );

  return (
    <div style={{minHeight:"100vh",background:"#0d0d1a",color:"white",padding:24,fontFamily:"sans-serif"}}>
      <div style={{textAlign:"center",marginBottom:32}}>
        <h1 style={{background:"linear-gradient(135deg,#a78bfa,#ec4899)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontSize:32,margin:0}}>⚡ ResumeAI</h1>
        <p style={{color:"#888",marginTop:8}}>AI-Powered Resume Builder</p>
        <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:16}}>
          {[1,2,3].map(s=><div key={s} style={{width:32,height:4,borderRadius:4,background:step>=s?"#7c3aed":"#333"}}/>)}
        </div>
      </div>

      {step===1 && (
        <div style={card}>
          <h2 style={{color:"#a78bfa",marginTop:0}}>Step 1 — Personal Info</h2>
          {inp("Full Name","name","John Doe")}
          {inp("Email","email","john@email.com")}
          {inp("Phone","phone","+91 9999999999")}
          {inp("LinkedIn URL","linkedin","linkedin.com/in/johndoe")}
          <div style={{textAlign:"right"}}>{btn("Next →",()=>setStep(2))}</div>
        </div>
      )}

      {step===2 && (
        <div style={card}>
          <h2 style={{color:"#a78bfa",marginTop:0}}>Step 2 — Education & Skills</h2>
          {inp("Education","education","B.Tech CSE, XYZ University, 2024",true)}
          {inp("Skills","skills","Python, React, SQL, Machine Learning",true)}
          {inp("Certifications","certifications","AWS Cloud Practitioner, Google Analytics",true)}
          <div style={{display:"flex",justifyContent:"space-between"}}>{btn("← Back",()=>setStep(1))}{btn("Next →",()=>setStep(3))}</div>
        </div>
      )}

      {step===3 && (
        <div style={card}>
          <h2 style={{color:"#a78bfa",marginTop:0}}>Step 3 — Experience & Projects</h2>
          {inp("Work Experience","experience","Software Intern at ABC Corp (2023) — Built REST APIs",true)}
          {inp("Projects","projects","E-commerce site using React and Node.js",true)}
          {error && <p style={{color:"#f87171",background:"#2a1a1a",padding:12,borderRadius:8}}>{error}</p>}
          <div style={{display:"flex",justifyContent:"space-between"}}>
            {btn("← Back",()=>setStep(2))}
            {btn(loading?"⏳ Generating...":"✨ Generate Resume", generate, loading)}
          </div>
        </div>
      )}

      {step===4 && (
        <div style={{maxWidth:800,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <h2 style={{color:"#a78bfa",margin:0}}>✅ Your Resume</h2>
            <div style={{display:"flex",gap:8}}>
              {btn("← Edit",()=>setStep(3))}
              {btn("🖨️ Print / PDF",()=>window.print())}
            </div>
          </div>
          <div style={{background:"white",borderRadius:16,padding:40,boxShadow:"0 20px 60px rgba(0,0,0,0.5)"}} dangerouslySetInnerHTML={{__html:resume}}/>
        </div>
      )}
    </div>
  );
}

export default App;