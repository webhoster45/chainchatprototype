import React, { useState } from "react";
import API from "../api";

/** Shorten an address: first 6, last 4 */
function shortAddr(addr = "") {
  if (!addr || addr.length <= 10) return addr;
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export default function Sidebar({
  user,
  groups = [],
  chats = [],
  selectedChat,
  selectedGroup,
  setSelectedChat,
  setSelectedGroup,
  openNewChatModal,
  openNewGroupModal
}) {
  const [showMembers, setShowMembers] = useState(null);

  // fallback to localStorage if user prop missing
  const metaFromProp = user?.meta_account || user?.xion_address || "";
  const metaFromStorage = typeof window !== "undefined" ? (localStorage.getItem("meta_account") || "") : "";
  const meta = metaFromProp || metaFromStorage;

  const copyMeta = async () => {
    try {
      await navigator.clipboard.writeText(meta || "");
      // optionally add a small toast here
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  const loadGroupMembers = async (groupName) => {
    try {
      const res = await API.get(`/group/${encodeURIComponent(groupName)}/members`);
      setShowMembers({ groupName, members: res.data.members || [] });
    } catch (err) {
      console.error("load members", err);
      setShowMembers({ groupName, members: [] });
    }
  };

  return (
    <aside className="sidebar bg-glass">
      <div className="user-row" style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <div className="logo-mark">C</div>
        <div style={{ minWidth: 0 }}>
          <div className="font-semibold truncate">{user?.username || localStorage.getItem("username") || "You"}</div>
          <div className="meta" style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6 }}>
            <div
              className="addr-short truncate"
              title={meta}
              style={{ fontSize: 12, color: "var(--cc-muted)" }}
            >
              {meta ? shortAddr(meta) : "No address"}
            </div>

            <button
              className="btn btn-outline copy-btn"
              style={{ padding: "6px 8px" }}
              onClick={copyMeta}
              title="Copy meta account"
            >
              Copy
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-3">
        <button className="btn btn-primary" onClick={openNewChatModal}>New Chat</button>
        <button className="btn btn-outline" onClick={openNewGroupModal}>New Group</button>
      </div>

      <div style={{ marginTop: 12, overflow: "auto", maxHeight: "60vh", paddingRight: 8 }}>
        <div style={{ marginBottom: 8 }}><strong className="text-muted">Chats</strong></div>
        {chats.length === 0 ? <div className="section-text">No chats yet</div> : null}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {chats.map(c => (
            <div key={c.id}
              onClick={() => { setSelectedGroup && setSelectedGroup(null); setSelectedChat && setSelectedChat(c); }}
              className={`bg-white p-3 rounded-md cursor-pointer ${selectedChat?.id === c.id ? "border border-[rgba(51,144,236,0.12)]" : "hover:bg-[rgba(3,7,18,0.02)]"}`}>
              <div style={{ fontWeight: 700 }}>{c.username}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{c.lastMessage || ""}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16 }}><strong className="text-muted">Groups</strong></div>
        {groups.length === 0 ? <div className="section-text">No groups joined</div> : null}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
          {groups.map(g => (
            <div key={g._id} className={`bg-white p-3 rounded-md cursor-pointer ${selectedGroup?._id === g._id ? "border border-[rgba(28,133,211,0.10)]" : "hover:bg-[rgba(3,7,18,0.02)]"}`}
              onClick={() => { setSelectedChat && setSelectedChat(null); setSelectedGroup && setSelectedGroup(g); }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 700 }}>{g.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", cursor: "pointer" }} onClick={(e) => { e.stopPropagation(); loadGroupMembers(g.group_name || g.name); }}>
                  Members
                </div>
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{g.description || ""}</div>
            </div>
          ))}
        </div>

        {showMembers ? (
          <div style={{ marginTop: 12 }} className="section-card">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>Members — {showMembers.groupName}</strong>
              <button className="btn btn-outline" onClick={() => setShowMembers(null)}>Close</button>
            </div>
            <div style={{ marginTop: 8 }}>
              {showMembers.members.length === 0 ? <div className="section-text">No members found</div> :
                showMembers.members.map((m, i) => <div key={i} style={{ padding: "6px 0", borderBottom: "1px solid rgba(11,12,23,0.03)" }}>{m.meta_account || m}</div>)}
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
