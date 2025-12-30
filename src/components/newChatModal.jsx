import React, { useState } from "react";

export default function NewChatModal({ onClose, onCreate }) {
  const [username, setUsername] = useState("");
  const create = () => {
    if (!username.trim()) return;
    onCreate(username.trim());
    setUsername("");
  };
  return (
    <div style={{position:"fixed", inset:0, zIndex:60, display:"flex", alignItems:"center", justifyContent:"center"}}>
      <div style={{position:"absolute", inset:0, background:"rgba(0,0,0,0.25)"}} onClick={onClose}></div>
      <div className="bg-glass section-card" style={{width:"100%", maxWidth:520, zIndex:61}}>
        <h3 style={{fontSize:18, fontWeight:700}}>Start a new chat</h3>
        <input className="input-cc" placeholder="username or meta_account" value={username} onChange={(e)=>setUsername(e.target.value)} />
        <div style={{display:"flex", justifyContent:"flex-end", gap:8, marginTop:12}}>
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={create}>Start</button>
        </div>
      </div>
    </div>
  );
}
