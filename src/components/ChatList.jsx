import React, { useState } from "react";

export default function ChatList({
  chats = [],
  groups = [],
  selectedChat,
  selectedGroup,
  setSelectedChat,
  setSelectedGroup
}) {
  const [search, setSearch] = useState("");

  const filteredChats = chats.filter(c =>
    c.username?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "18px" }}>

      {/* SEARCH BAR */}
      <input
        placeholder="Search"
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginBottom: 20,
          outline: "none",
          border: "1px solid rgba(0,0,0,0.12)",
        }}
      />

      {/* CHATS SECTION */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontWeight: 700,
            color: "#2573fa",
            marginBottom: 8,
            fontSize: 15,
          }}
        >
          Chats
        </div>

        <div className="list-wrapper">
          {filteredChats.length === 0 ? (
            <div style={{ fontSize: 13, color: "#6b7280", padding: 10 }}>
              No chats found
            </div>
          ) : (
            filteredChats.map(chat => (
              <div
                key={chat.id}
                className={`list-item ${
                  selectedChat?.id === chat.id ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedGroup(null);
                  setSelectedChat(chat);
                }}
                style={{
                  borderRadius: 12,
                }}
              >
                <div className="list-title">{chat.username}</div>
                <div className="list-sub">{chat.lastMessage || "No messages yet"}</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* GROUPS SECTION */}
      <div>
        <div
          style={{
            fontWeight: 700,
            color: "#2573fa",
            marginBottom: 8,
            fontSize: 15,
          }}
        >
          Groups
        </div>

        <div className="list-wrapper">
          {groups.length === 0 ? (
            <div style={{ fontSize: 13, color: "#6b7280", padding: 10 }}>
              No groups available
            </div>
          ) : (
            groups.map(group => (
              <div
                key={group._id}
                className={`list-item ${
                  selectedGroup?._id === group._id ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedChat(null);
                  setSelectedGroup(group);
                }}
                style={{
                  borderRadius: 12,
                }}
              >
                <div className="list-title">{group.name}</div>
                <div className="list-sub">{group.description || "No description"}</div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
