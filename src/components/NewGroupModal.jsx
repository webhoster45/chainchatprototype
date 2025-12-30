import React, { useState } from "react";

export default function NewGroupModal({ onClose, onCreate }) {
  const [groupName, setGroupName] = useState("");
  const create = () => {
    if (!groupName.trim()) return;
    onCreate(groupName.trim());
    setGroupName("");
  };
  return (
    <div style={{position:"fixed", inset:0, zIndex:60, display:"flex", alignItems:"center", justifyContent:"center"}}>
      <div style={{position:"absolute", inset:0, background:"rgba(0,0,0,0.25)"}} onClick={onClose}></div>
      <div className="bg-glass section-card" style={{width:"100%", maxWidth:520, zIndex:61}}>
        <h3 style={{fontSize:18, fontWeight:700}}>Create a new group</h3>
        <input className="input-cc" placeholder="group name" value={groupName} onChange={(e)=>setGroupName(e.target.value)} />
        <div style={{display:"flex", justifyContent:"flex-end", gap:8, marginTop:12}}>
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={create}>Create</button>
        </div>
      </div>
    </div>
  );
}
