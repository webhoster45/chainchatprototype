import React, { useState } from "react";
import API from "../api";
import socket from "../socket";

export default function ChatInput({ user, group, chat, onLocalMessage }) {
  const [message, setMessage] = useState("");
  const sending = async (ev) => {
    ev.preventDefault();
    if (!message.trim()) return;

    const from = user?.meta_account || user?.xion_address;
    const timestamp = new Date().toISOString();

    if (group) {
      // prefer server-side on-chain flow. We'll POST to /send-group-message with sender_mnemonic if you manage mnemonics.
      try {
        // Try to notify server to send group message (server should handle signing)
        await API.post("/send-group-message", {
          group_name: group.group_name || group.name,
          sender_mnemonic: user?.mnemonic || "", // WARNING: only use mnemonics in secure contexts!
          message: message.trim(),
        }).catch(err => {
          // fallback: emit socket for UX
          socket.emit("sendGroupMessage", { from, to: group.group_name || group.name, message: message.trim(), timestamp });
        });
      } catch (err) { console.error(err); }
      // For local UI update:
      onLocalMessage && onLocalMessage({ sender: from, text: message.trim(), timestamp, _local: true });
    } else {
      // DM via socket + save to DB via backend
      const to = chat?.meta_account || chat?.id || chat?.username;
      const payload = { from, to, message: message.trim(), timestamp };
      socket.emit("sendMessage", payload);
      // optional: persist DM to backend if you have an endpoint
      try {
        await API.post("/messages/save", payload).catch(()=>{}); // backend may or may not have this
      } catch (err) {}
      onLocalMessage && onLocalMessage({ sender: from, text: message.trim(), timestamp, _local: true });
    }

    setMessage("");
  };

  return (
    <form onSubmit={sending} className="input-area">
      <input className="input-cc" placeholder={group ? `Message #${group.name}` : "Type a message..."} value={message} onChange={e=>setMessage(e.target.value)} />
      <button className="btn btn-primary" type="submit">Send</button>
    </form>
  );
}
