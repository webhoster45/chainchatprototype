import React from "react";
import { FaComments, FaUsers } from "react-icons/fa";

export default function LeftNav() {
  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "20px"
      }}
    >
      <h2 style={{ fontWeight: 800, marginBottom: 10, color: "#2573fa", fontSize: 22 }}>
        ChainChat
      </h2>

      <div className="nav-item">
        <FaComments size={20} />
        <span>Chats</span>
      </div>

      <div className="nav-item">
        <FaUsers size={20} />
        <span>Groups</span>
      </div>
    </div>
  );
}
