import { v as useNavigate, j as jsxRuntimeExports } from "./index-C4gxevNM.js";
function IndiaMap() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 320 380",
      className: "w-40 h-48 md:w-52 md:h-60",
      "aria-label": "India map outline",
      role: "img",
      style: { filter: "drop-shadow(0 0 10px #FF993380)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M160,12 L180,20 L210,18 L238,30 L252,50 L260,72 L255,95\n           L270,112 L278,135 L272,158 L262,175 L270,195 L268,215\n           L255,232 L240,245 L230,260 L215,270 L200,285 L185,298\n           L175,315 L160,328 L145,315 L135,298 L120,285 L105,270\n           L90,260 L75,245 L60,232 L50,215 L48,195 L56,175\n           L46,158 L42,135 L50,112 L65,95 L60,72 L68,50\n           L82,30 L110,18 L140,20 Z",
            fill: "#FF993310",
            stroke: "#FF9933",
            strokeWidth: "2"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M140,20 L130,8 L145,2 L160,6 L175,2 L190,8 L180,20",
            fill: "none",
            stroke: "#FF9933",
            strokeWidth: "1.5",
            opacity: "0.7"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "165", cy: "170", r: "4", fill: "#FF9933", opacity: "0.9" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "165",
            cy: "170",
            r: "8",
            fill: "none",
            stroke: "#FF9933",
            strokeWidth: "1",
            opacity: "0.4"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "ellipse",
          {
            cx: "175",
            cy: "345",
            rx: "8",
            ry: "12",
            fill: "none",
            stroke: "#FF9933",
            strokeWidth: "1",
            opacity: "0.4"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "160",
            cy: "190",
            r: "18",
            fill: "none",
            stroke: "#13880880",
            strokeWidth: "1",
            strokeDasharray: "4 3"
          }
        )
      ]
    }
  );
}
function StartScreen() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative min-h-screen w-full flex flex-col items-center justify-between overflow-hidden",
      style: { background: "#0A0E1A" },
      "data-ocid": "start.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "stars-bg absolute inset-0 pointer-events-none",
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute top-0 left-0 right-0 h-1 flex z-10",
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", style: { background: "#FF9933" } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-white" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", style: { background: "#138808" } })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full flex items-center justify-between px-6 pt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-xs font-mono tracking-widest",
              style: { color: "#FF993380" },
              children: "ISRO-SIM-v6"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-xs font-mono tracking-widest",
              style: { color: "#00D4FF" },
              children: "SYSTEM ONLINE"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center gap-6 flex-1 justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IndiaMap, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "font-display font-bold text-5xl md:text-7xl tracking-tight",
                style: { color: "#FF9933", textShadow: "0 0 24px #FF993360" },
                children: "SARVATRA"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono text-xs md:text-sm tracking-widest",
                style: { color: "#FF993390" },
                children: "SARVADHA SANADH ADVANCED MISSION SYSTEM"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-mono text-xs tracking-wide mt-1",
                style: { color: "#00D4FF" },
                children: "India's Next-Generation Mission Control Platform"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/loading" }),
              "data-ocid": "start.primary_button",
              className: "mt-2 px-10 py-3 font-mono text-sm font-bold tracking-widest uppercase transition-all duration-200 hover:opacity-80 active:scale-95",
              style: {
                background: "#FF9933",
                color: "#0A0E1A",
                borderRadius: "3px",
                boxShadow: "0 0 20px #FF993350"
              },
              children: "⟶ ENTER SYSTEM"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center gap-1 pb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex mb-2", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-0.5", style: { background: "#FF9933" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-0.5 bg-white opacity-60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-0.5", style: { background: "#138808" } })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-mono text-xs tracking-widest",
              style: { color: "#FF9933" },
              "data-ocid": "start.copyright",
              children: "DEVELOPED BY INVARA GROUP OF INDUSTRIES"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "font-mono text-xs",
              style: { color: "rgba(200,220,255,0.25)" },
              children: [
                "SARVATRA HIS · ",
                (/* @__PURE__ */ new Date()).getFullYear()
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        .stars-bg {
          background-image:
            radial-gradient(1px 1px at 10% 15%, rgba(200,220,255,0.8) 0%, transparent 100%),
            radial-gradient(1px 1px at 25% 45%, rgba(200,220,255,0.6) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 40% 10%, rgba(200,220,255,0.9) 0%, transparent 100%),
            radial-gradient(1px 1px at 55% 70%, rgba(200,220,255,0.7) 0%, transparent 100%),
            radial-gradient(1px 1px at 70% 30%, rgba(200,220,255,0.5) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 80% 55%, rgba(200,220,255,0.8) 0%, transparent 100%),
            radial-gradient(1px 1px at 90% 80%, rgba(200,220,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 15% 85%, rgba(200,220,255,0.7) 0%, transparent 100%),
            radial-gradient(1px 1px at 35% 60%, rgba(200,220,255,0.5) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 60% 90%, rgba(200,220,255,0.9) 0%, transparent 100%),
            radial-gradient(1px 1px at 75% 5%, rgba(200,220,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 5% 50%, rgba(200,220,255,0.7) 0%, transparent 100%);
        }
      ` })
      ]
    }
  );
}
export {
  StartScreen as default
};
