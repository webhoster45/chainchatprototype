import React from "react";

export default function ChatWindow({ chat, group }) {
  const activeChat = chat || group;

  return (
    <div className="chat-window">

      {/* NO CHAT SELECTED */}
      {!activeChat && (
        <div className="empty-chat">
          <h2>ChainChat</h2>
          <p>Select a chat to start messaging</p>
        </div>
      )}

      {/* CHAT HEADER */}
      {activeChat && (
        <div className="chat-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>
              {group
                ? group.name
                : chat
                ? chat.username || chat.name
                : "Select a chat"}
            </div>

            <div style={{ fontSize: 12, color: "#6b7280" }}>
              {group
                ? `${group.members?.length || 0} members`
                : chat
                ? "Direct chat"
                : ""}
            </div>
          </div>
        </div>
      )}

      {/* CHAT MESSAGES */}
      {activeChat && (
        <div className="chat-body">
          <div className="msg-bubble left">
            Hi! This is a sample message.
          </div>
          <div className="msg-bubble right">
            Hello! ChainChat UI looks clean now.
          </div>
        </div>
      )}

      {/* MESSAGE INPUT */}
      {activeChat && (
        <div className="chat-input-bar">
          <input
            placeholder="Type a message…"
            className="chat-input"
          />
          <button className="send-btn">Send</button>
        </div>
      )}

    </div>
  );
}
