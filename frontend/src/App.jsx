import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";
import ChatHeader from "./components/header";
import logo from '../src/assets/logo.jpeg'
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        question: input,
      });

      const botMsg = { role: "bot", text: res.data.answer };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Error connecting to server" },
      ]);
    }

    setLoading(false);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="app-container">

      <div className="app">

        <div className="sidebar">
          <div className="logo-wrapper">
            <img src={logo} alt="HR Logo" className="logo-img" />

            <div className="text-block">
              <div className="text-lg font-bold tracking-wide">HR Assistant</div>
              <div className="text-xs text-gray-400">TechCorp Solutions</div>
            </div>
          </div>
          <button onClick={() => setMessages([])}>+ New Chat</button>
        </div>

        <div className="chat">

          <ChatHeader />

          <div className="messages">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`msg ${msg.role === "user" ? "user" : "bot"}`}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {msg.text}
              </ReactMarkdown>
            </div>
          ))}
            {loading && <div className="msg bot">Thinking...</div>}
            <div ref={bottomRef} />
          </div>

          <div className="inputBox">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>

        </div>

      </div>
    </div>
  );
}