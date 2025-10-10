import { useEffect, useState } from "react";
import { socket } from "../socket";

const Chat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [room1, setRoom1] = useState("22");
  const [joined, setJoined] = useState(false);

  const handleJoinRoom = () => {
    socket.emit("joinRoom", room1);
    setJoined(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    if (!joined) {
      alert("⚠️ You must join the room first!");
      return;
    }

    socket.emit("sendRoomMessage", { room1, message });
    setMessage("");
  };

  useEffect(() => {
    socket.on("receiveRoomMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("receiveRoomMessage");
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 text-white">
      <div className="bg-gray-800 rounded-2xl shadow-lg w-full max-w-md p-6">
        <h1 className="text-2xl font-semibold text-center mb-6">
          💬 Chat Room: <span className="text-indigo-400">{room1}</span>
        </h1>

        {/* Room Join Section */}
        {!joined && (
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={room1}
              onChange={(e) => setRoom1(e.target.value)}
              placeholder="Enter Room ID..."
              className="flex-1 px-3 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              onClick={handleJoinRoom}
              className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg font-semibold transition"
            >
              Join
            </button>
          </div>
        )}

        {/* Messages Box */}
        <div className="h-64 overflow-y-auto bg-gray-700 rounded-lg p-4 mb-4 shadow-inner">
          {messages.length === 0 ? (
            <p className="text-gray-400 text-center">No messages yet...</p>
          ) : (
            messages.map((m, i) => (
              <div
                key={i}
                className={`my-2 p-2 rounded-lg ${
                  m.includes(socket.id)
                    ? "bg-indigo-600 self-end text-right"
                    : "bg-gray-600"
                }`}
              >
                {m}
              </div>
            ))
          )}
        </div>

        {/* Message Input */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={message}
            placeholder="Type a message..."
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg font-semibold transition"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
