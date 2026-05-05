import { r as reactExports, j as jsxRuntimeExports } from "./index-C4gxevNM.js";
import { B as Button } from "./button-BmoEld88.js";
import { C as Card } from "./card-BcDBQwCz.js";
import "./index-BdlUFbuc.js";
const CANVAS_W = 400;
const CANVAS_H = 400;
const CELL = 40;
const MOVE_STEP = 10;
const ROTATE_DEG = 10;
function drawGrid(ctx) {
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 0.5;
  for (let x = 0; x <= CANVAS_W; x += CELL) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_H);
    ctx.stroke();
  }
  for (let y = 0; y <= CANVAS_H; y += CELL) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }
}
function drawRover(ctx, px, py, heading) {
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(heading * Math.PI / 180);
  ctx.fillStyle = "#00D4FF";
  ctx.fillRect(-10, -14, 20, 28);
  ctx.fillStyle = "#FF9933";
  ctx.fillRect(-14, -12, 5, 10);
  ctx.fillRect(9, -12, 5, 10);
  ctx.fillRect(-14, 4, 5, 10);
  ctx.fillRect(9, 4, 5, 10);
  ctx.fillStyle = "#138808";
  ctx.fillRect(-4, -18, 8, 6);
  ctx.restore();
}
function RoverControlPage() {
  const canvasRef = reactExports.useRef(null);
  const [rover, setRover] = reactExports.useState({
    px: CANVAS_W / 2,
    py: CANVAS_H / 2,
    heading: 0,
    speed: 0,
    battery: 100,
    status: "STANDBY"
  });
  const roverRef = reactExports.useRef(rover);
  roverRef.current = rover;
  const moveRover = reactExports.useCallback(
    (direction) => {
      setRover((prev) => {
        const r = { ...prev };
        const rad = r.heading * Math.PI / 180;
        if (direction === "left") {
          r.heading = (r.heading - ROTATE_DEG + 360) % 360;
          r.speed = 0;
          r.status = "TURNING LEFT";
        } else if (direction === "right") {
          r.heading = (r.heading + ROTATE_DEG) % 360;
          r.speed = 0;
          r.status = "TURNING RIGHT";
        } else if (direction === "forward") {
          r.px = Math.max(
            14,
            Math.min(CANVAS_W - 14, r.px + Math.sin(rad) * MOVE_STEP)
          );
          r.py = Math.max(
            14,
            Math.min(CANVAS_H - 14, r.py - Math.cos(rad) * MOVE_STEP)
          );
          r.speed = 1.2;
          r.battery = Math.max(0, r.battery - 0.1);
          r.status = "MOVING FORWARD";
        } else {
          r.px = Math.max(
            14,
            Math.min(CANVAS_W - 14, r.px - Math.sin(rad) * MOVE_STEP)
          );
          r.py = Math.max(
            14,
            Math.min(CANVAS_H - 14, r.py + Math.cos(rad) * MOVE_STEP)
          );
          r.speed = 0.8;
          r.battery = Math.max(0, r.battery - 0.05);
          r.status = "REVERSING";
        }
        return r;
      });
    },
    []
  );
  reactExports.useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        moveRover("forward");
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        moveRover("backward");
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveRover("left");
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        moveRover("right");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [moveRover]);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0A0E1A";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    drawGrid(ctx);
    ctx.strokeStyle = "#1e3a5f";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(CANVAS_W / 2, CANVAS_H / 2, 8, 0, Math.PI * 2);
    ctx.stroke();
    drawRover(ctx, rover.px, rover.py, rover.heading);
    ctx.fillStyle = "#4a6fa5";
    ctx.font = "10px monospace";
    ctx.fillText(
      `X: ${Math.round(rover.px - CANVAS_W / 2)}  Y: ${Math.round(CANVAS_H / 2 - rover.py)}`,
      8,
      14
    );
  }, [rover]);
  const posX = Math.round(rover.px - CANVAS_W / 2);
  const posY = Math.round(CANVAS_H / 2 - rover.py);
  const telemetry = [
    { label: "Position X", value: `${posX} px`, ocid: "rover.pos_x" },
    { label: "Position Y", value: `${posY} px`, ocid: "rover.pos_y" },
    { label: "Heading", value: `${rover.heading}°`, ocid: "rover.heading" },
    {
      label: "Speed",
      value: `${rover.speed.toFixed(1)} m/s`,
      ocid: "rover.speed"
    },
    {
      label: "Battery",
      value: `${rover.battery.toFixed(1)} %`,
      ocid: "rover.battery"
    },
    { label: "Status", value: rover.status, ocid: "rover.status" }
  ];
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              style: {
                color: "#00D4FF",
                fontSize: "1.5rem",
                fontWeight: 700,
                letterSpacing: "0.1em"
              },
              children: "🤖 ROVER CONTROL SYSTEM"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "#FF9933", fontSize: "0.8rem", marginTop: 4 }, children: "SARVATRA HIS · Use arrow keys or buttons to navigate" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 lg:flex-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              style: {
                background: "#111827",
                border: "1px solid #1e3a5f",
                padding: 24,
                minWidth: 220
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    style: {
                      color: "#00D4FF",
                      fontWeight: 700,
                      marginBottom: 16,
                      fontSize: "0.85rem",
                      letterSpacing: "0.08em"
                    },
                    children: "TELEMETRY"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: telemetry.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": t.ocid,
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #0d1f35",
                      paddingBottom: 8
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#4a6fa5", fontSize: "0.78rem" }, children: t.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            color: "#E8EAF0",
                            fontWeight: 600,
                            fontSize: "0.85rem"
                          },
                          children: t.value
                        }
                      )
                    ]
                  },
                  t.label
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                style: {
                  background: "#111827",
                  border: "1px solid #1e3a5f",
                  padding: 12,
                  display: "inline-block"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "canvas",
                  {
                    ref: canvasRef,
                    width: CANVAS_W,
                    height: CANVAS_H,
                    "data-ocid": "rover.canvas_target",
                    style: { display: "block", borderRadius: 4 }
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                style: {
                  background: "#111827",
                  border: "1px solid #1e3a5f",
                  padding: 16
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        color: "#4a6fa5",
                        fontSize: "0.72rem",
                        marginBottom: 12,
                        letterSpacing: "0.08em"
                      },
                      children: "MANUAL CONTROLS"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 56px)",
                        gap: 6,
                        justifyContent: "start"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            type: "button",
                            "data-ocid": "rover.up_button",
                            onClick: () => moveRover("forward"),
                            style: {
                              background: "#1e3a5f",
                              color: "#00D4FF",
                              fontSize: "1.1rem",
                              padding: 0,
                              height: 48,
                              border: "1px solid #00D4FF"
                            },
                            children: "▲"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            type: "button",
                            "data-ocid": "rover.left_button",
                            onClick: () => moveRover("left"),
                            style: {
                              background: "#1e3a5f",
                              color: "#FF9933",
                              fontSize: "1.1rem",
                              padding: 0,
                              height: 48,
                              border: "1px solid #FF9933"
                            },
                            children: "◄"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            type: "button",
                            "data-ocid": "rover.down_button",
                            onClick: () => moveRover("backward"),
                            style: {
                              background: "#1e3a5f",
                              color: "#00D4FF",
                              fontSize: "1.1rem",
                              padding: 0,
                              height: 48,
                              border: "1px solid #00D4FF"
                            },
                            children: "▼"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            type: "button",
                            "data-ocid": "rover.right_button",
                            onClick: () => moveRover("right"),
                            style: {
                              background: "#1e3a5f",
                              color: "#FF9933",
                              fontSize: "1.1rem",
                              padding: 0,
                              height: 48,
                              border: "1px solid #FF9933"
                            },
                            children: "►"
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "#2a4a7f", fontSize: "0.7rem", marginTop: 32 }, children: "DEVELOPED BY INVARA GROUP OF INDUSTRIES" })
      ]
    }
  );
}
export {
  RoverControlPage as default
};
