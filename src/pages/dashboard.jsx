import React from "react";

export default function Dashboard() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "800",
          color: "#2573fa",
          marginBottom: "12px",
        }}
      >
        ChainChat
      </h1>

      <p
        style={{
          fontSize: "18px",
          color: "#6b7280",
        }}
      >
        🚧 Coming Soon
      </p>
    </div>
  );
}
