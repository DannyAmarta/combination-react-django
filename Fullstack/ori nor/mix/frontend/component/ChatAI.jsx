import React, { useState } from "react";
import Axios from "axios";

export default function ChatGPT() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const newMessages = [...messages, { user: "You", text: input }];
    setMessages(newMessages);

    try {
      const res = await Axios.post("/api/ai-chat/", { message: input });
      setMessages([...newMessages, { user: "AI", text: res.data.response }]);
      setInput("");
    } catch (err) {
      console.error(err);
      setMessages([...newMessages, { user: "AI", text: "Error: Could not get response." }]);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "auto" }}>
      <div style={{ border: "1px solid #ccc", padding: 10, height: 300, overflowY: "scroll" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ textAlign: m.user === "AI" ? "left" : "right" }}>
            <b>{m.user}:</b> {m.text}
          </div>
        ))}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "80%" }}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
