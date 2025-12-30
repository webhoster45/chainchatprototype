// singleton socket instance
import io from "socket.io-client";

const SOCKET_URL = "https://chainchat-backend.onrender.com"; // change if needed
const socket = io(SOCKET_URL, {
  transports: ["websocket", "polling"],
  autoConnect: true,
});

export default socket;
