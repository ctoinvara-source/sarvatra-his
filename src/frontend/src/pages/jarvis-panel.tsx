// JARVIS AI Control Panel — simplified keyword-based chat
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useRef, useState } from "react";

interface Message {
  id: number;
  role: "user" | "jarvis";
  text: string;
}

function getResponse(input: string): string {
  const cmd = input.toLowerCase().trim();
  if (cmd.includes("status"))
    return "All systems nominal. Mission phase: Launch Preparation.";
  if (cmd.includes("trajectory"))
    return "SITARA trajectory calculated. PSLV on nominal path. No collision risks detected.";
  if (cmd.includes("power"))
    return "Power systems: Solar input 450W, Battery at 87%, Temperature nominal.";
  if (cmd.includes("navigation"))
    return "Navigation: Altitude 350km, Velocity 7.8km/s, Course: Nominal.";
  if (cmd.includes("risk"))
    return "Current risk level: LOW. No anomalies detected.";
  if (cmd.includes("abort"))
    return "ABORT command requires Mission Director approval. Flagging for review.";
  return `Command acknowledged. Processing request: "${input}". Standing by.`;
}

const WELCOME: Message = {
  id: 0,
  role: "jarvis",
  text: "Hello. I am JARVIS, your mission AI. Type a command below. Try: status, trajectory, power, navigation, risk, abort.",
};

export default function JarvisPanel() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  function send() {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { id: Date.now(), role: "user", text };
    const jarvisMsg: Message = {
      id: Date.now() + 1,
      role: "jarvis",
      text: getResponse(text),
    };
    setMessages((prev) => [...prev, userMsg, jarvisMsg]);
    setInput("");
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") send();
  }

  return (
    <div
      style={{
        background: "#0A0E1A",
        minHeight: "100vh",
        color: "#E8EAF0",
        fontFamily: "monospace",
      }}
      className="p-6"
    >
      {/* Header */}
      <div className="mb-6">
        <h1
          style={{
            color: "#00D4FF",
            fontSize: "1.5rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          🤖 JARVIS AI CONTROL
        </h1>
        <p style={{ color: "#FF9933", fontSize: "0.8rem", marginTop: 4 }}>
          Intelligent Mission Assistant · SARVATRA HIS
        </p>
      </div>

      {/* Chat Window */}
      <div
        data-ocid="jarvis.chat_panel"
        style={{
          background: "#0D1F35",
          border: "1px solid #1e3a5f",
          borderRadius: 6,
          height: 420,
          overflowY: "auto",
          padding: 20,
          marginBottom: 16,
          maxWidth: 800,
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            data-ocid={`jarvis.message.${messages.indexOf(msg) + 1}`}
            style={{ marginBottom: 16 }}
          >
            <span
              style={{
                color: msg.role === "user" ? "#FF9933" : "#00D4FF",
                fontWeight: 700,
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
              }}
            >
              {msg.role === "user" ? "▶ USER" : "◈ JARVIS"}
            </span>
            <p
              style={{
                color: msg.role === "user" ? "#E8EAF0" : "#a8d8f0",
                fontSize: "0.88rem",
                marginTop: 4,
                lineHeight: 1.6,
                paddingLeft: 12,
                borderLeft: `2px solid ${msg.role === "user" ? "#FF9933" : "#00D4FF"}`,
              }}
            >
              {msg.text}
            </p>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input Row */}
      <div
        style={{ display: "flex", gap: 10, maxWidth: 800 }}
        data-ocid="jarvis.input_row"
      >
        <Input
          data-ocid="jarvis.command_input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Enter mission command..."
          style={{
            flex: 1,
            background: "#0D1F35",
            border: "1px solid #1e3a5f",
            color: "#E8EAF0",
            fontFamily: "monospace",
            fontSize: "0.9rem",
          }}
        />
        <Button
          type="button"
          data-ocid="jarvis.send_button"
          onClick={send}
          style={{
            background: "#00D4FF",
            color: "#0A0E1A",
            fontWeight: 700,
            letterSpacing: "0.1em",
            fontSize: "0.85rem",
            border: "none",
            minWidth: 80,
          }}
        >
          SEND
        </Button>
      </div>

      <p style={{ color: "#2a4a7f", fontSize: "0.7rem", marginTop: 40 }}>
        DEVELOPED BY INVARA GROUP OF INDUSTRIES
      </p>
    </div>
  );
}
