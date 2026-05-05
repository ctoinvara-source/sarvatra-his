import { j as jsxRuntimeExports, a as cn, r as reactExports } from "./index-C4gxevNM.js";
import { B as Button } from "./button-BmoEld88.js";
import "./index-BdlUFbuc.js";
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
function getResponse(input) {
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
const WELCOME = {
  id: 0,
  role: "jarvis",
  text: "Hello. I am JARVIS, your mission AI. Type a command below. Try: status, trajectory, power, navigation, risk, abort."
};
function JarvisPanel() {
  const [messages, setMessages] = reactExports.useState([WELCOME]);
  const [input, setInput] = reactExports.useState("");
  const bottomRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    (_a = bottomRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  });
  function send() {
    const text = input.trim();
    if (!text) return;
    const userMsg = { id: Date.now(), role: "user", text };
    const jarvisMsg = {
      id: Date.now() + 1,
      role: "jarvis",
      text: getResponse(text)
    };
    setMessages((prev) => [...prev, userMsg, jarvisMsg]);
    setInput("");
  }
  function onKeyDown(e) {
    if (e.key === "Enter") send();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        background: "#0A0E1A",
        minHeight: "100vh",
        color: "#E8EAF0",
        fontFamily: "monospace"
      },
      className: "p-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              style: {
                color: "#00D4FF",
                fontSize: "1.5rem",
                fontWeight: 700,
                letterSpacing: "0.1em"
              },
              children: "🤖 JARVIS AI CONTROL"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "#FF9933", fontSize: "0.8rem", marginTop: 4 }, children: "Intelligent Mission Assistant · SARVATRA HIS" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "jarvis.chat_panel",
            style: {
              background: "#0D1F35",
              border: "1px solid #1e3a5f",
              borderRadius: 6,
              height: 420,
              overflowY: "auto",
              padding: 20,
              marginBottom: 16,
              maxWidth: 800
            },
            children: [
              messages.map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": `jarvis.message.${messages.indexOf(msg) + 1}`,
                  style: { marginBottom: 16 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          color: msg.role === "user" ? "#FF9933" : "#00D4FF",
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          letterSpacing: "0.1em"
                        },
                        children: msg.role === "user" ? "▶ USER" : "◈ JARVIS"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        style: {
                          color: msg.role === "user" ? "#E8EAF0" : "#a8d8f0",
                          fontSize: "0.88rem",
                          marginTop: 4,
                          lineHeight: 1.6,
                          paddingLeft: 12,
                          borderLeft: `2px solid ${msg.role === "user" ? "#FF9933" : "#00D4FF"}`
                        },
                        children: msg.text
                      }
                    )
                  ]
                },
                msg.id
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bottomRef })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: { display: "flex", gap: 10, maxWidth: 800 },
            "data-ocid": "jarvis.input_row",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "jarvis.command_input",
                  value: input,
                  onChange: (e) => setInput(e.target.value),
                  onKeyDown,
                  placeholder: "Enter mission command...",
                  style: {
                    flex: 1,
                    background: "#0D1F35",
                    border: "1px solid #1e3a5f",
                    color: "#E8EAF0",
                    fontFamily: "monospace",
                    fontSize: "0.9rem"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  "data-ocid": "jarvis.send_button",
                  onClick: send,
                  style: {
                    background: "#00D4FF",
                    color: "#0A0E1A",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    fontSize: "0.85rem",
                    border: "none",
                    minWidth: 80
                  },
                  children: "SEND"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "#2a4a7f", fontSize: "0.7rem", marginTop: 40 }, children: "DEVELOPED BY INVARA GROUP OF INDUSTRIES" })
      ]
    }
  );
}
export {
  JarvisPanel as default
};
