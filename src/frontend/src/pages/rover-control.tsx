// Rover Control — simplified 2D canvas prototype
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCallback, useEffect, useRef, useState } from "react";

const CANVAS_W = 400;
const CANVAS_H = 400;
const CELL = 40;
const MOVE_STEP = 10;
const ROTATE_DEG = 10;

interface RoverState {
  px: number; // canvas pixel x
  py: number; // canvas pixel y
  heading: number; // degrees (0 = up)
  speed: number;
  battery: number;
  status: string;
}

function drawGrid(ctx: CanvasRenderingContext2D) {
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

function drawRover(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  heading: number,
) {
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate((heading * Math.PI) / 180);
  // Body
  ctx.fillStyle = "#00D4FF";
  ctx.fillRect(-10, -14, 20, 28);
  // Wheels
  ctx.fillStyle = "#FF9933";
  ctx.fillRect(-14, -12, 5, 10);
  ctx.fillRect(9, -12, 5, 10);
  ctx.fillRect(-14, 4, 5, 10);
  ctx.fillRect(9, 4, 5, 10);
  // Front indicator
  ctx.fillStyle = "#138808";
  ctx.fillRect(-4, -18, 8, 6);
  ctx.restore();
}

export default function RoverControlPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rover, setRover] = useState<RoverState>({
    px: CANVAS_W / 2,
    py: CANVAS_H / 2,
    heading: 0,
    speed: 0,
    battery: 100,
    status: "STANDBY",
  });
  const roverRef = useRef(rover);
  roverRef.current = rover;

  const moveRover = useCallback(
    (direction: "forward" | "backward" | "left" | "right") => {
      setRover((prev) => {
        const r = { ...prev };
        const rad = (r.heading * Math.PI) / 180;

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
            Math.min(CANVAS_W - 14, r.px + Math.sin(rad) * MOVE_STEP),
          );
          r.py = Math.max(
            14,
            Math.min(CANVAS_H - 14, r.py - Math.cos(rad) * MOVE_STEP),
          );
          r.speed = 1.2;
          r.battery = Math.max(0, r.battery - 0.1);
          r.status = "MOVING FORWARD";
        } else {
          r.px = Math.max(
            14,
            Math.min(CANVAS_W - 14, r.px - Math.sin(rad) * MOVE_STEP),
          );
          r.py = Math.max(
            14,
            Math.min(CANVAS_H - 14, r.py + Math.cos(rad) * MOVE_STEP),
          );
          r.speed = 0.8;
          r.battery = Math.max(0, r.battery - 0.05);
          r.status = "REVERSING";
        }
        return r;
      });
    },
    [],
  );

  // Keyboard controls
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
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

  // Redraw canvas when rover state changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#0A0E1A";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    drawGrid(ctx);

    // Draw target indicator at centre
    ctx.strokeStyle = "#1e3a5f";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(CANVAS_W / 2, CANVAS_H / 2, 8, 0, Math.PI * 2);
    ctx.stroke();

    drawRover(ctx, rover.px, rover.py, rover.heading);

    // Coordinates label
    ctx.fillStyle = "#4a6fa5";
    ctx.font = "10px monospace";
    ctx.fillText(
      `X: ${Math.round(rover.px - CANVAS_W / 2)}  Y: ${Math.round(CANVAS_H / 2 - rover.py)}`,
      8,
      14,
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
      ocid: "rover.speed",
    },
    {
      label: "Battery",
      value: `${rover.battery.toFixed(1)} %`,
      ocid: "rover.battery",
    },
    { label: "Status", value: rover.status, ocid: "rover.status" },
  ];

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
      <div className="mb-8">
        <h1
          style={{
            color: "#00D4FF",
            fontSize: "1.5rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          🤖 ROVER CONTROL SYSTEM
        </h1>
        <p style={{ color: "#FF9933", fontSize: "0.8rem", marginTop: 4 }}>
          SARVATRA HIS · Use arrow keys or buttons to navigate
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Telemetry */}
        <Card
          style={{
            background: "#111827",
            border: "1px solid #1e3a5f",
            padding: 24,
            minWidth: 220,
          }}
        >
          <h2
            style={{
              color: "#00D4FF",
              fontWeight: 700,
              marginBottom: 16,
              fontSize: "0.85rem",
              letterSpacing: "0.08em",
            }}
          >
            TELEMETRY
          </h2>
          <div className="flex flex-col gap-3">
            {telemetry.map((t) => (
              <div
                key={t.label}
                data-ocid={t.ocid}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #0d1f35",
                  paddingBottom: 8,
                }}
              >
                <span style={{ color: "#4a6fa5", fontSize: "0.78rem" }}>
                  {t.label}
                </span>
                <span
                  style={{
                    color: "#E8EAF0",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                  }}
                >
                  {t.value}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Canvas + Controls */}
        <div className="flex flex-col gap-4">
          <Card
            style={{
              background: "#111827",
              border: "1px solid #1e3a5f",
              padding: 12,
              display: "inline-block",
            }}
          >
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              data-ocid="rover.canvas_target"
              style={{ display: "block", borderRadius: 4 }}
            />
          </Card>

          {/* D-pad buttons */}
          <Card
            style={{
              background: "#111827",
              border: "1px solid #1e3a5f",
              padding: 16,
            }}
          >
            <p
              style={{
                color: "#4a6fa5",
                fontSize: "0.72rem",
                marginBottom: 12,
                letterSpacing: "0.08em",
              }}
            >
              MANUAL CONTROLS
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 56px)",
                gap: 6,
                justifyContent: "start",
              }}
            >
              <div />
              <Button
                type="button"
                data-ocid="rover.up_button"
                onClick={() => moveRover("forward")}
                style={{
                  background: "#1e3a5f",
                  color: "#00D4FF",
                  fontSize: "1.1rem",
                  padding: 0,
                  height: 48,
                  border: "1px solid #00D4FF",
                }}
              >
                ▲
              </Button>
              <div />
              <Button
                type="button"
                data-ocid="rover.left_button"
                onClick={() => moveRover("left")}
                style={{
                  background: "#1e3a5f",
                  color: "#FF9933",
                  fontSize: "1.1rem",
                  padding: 0,
                  height: 48,
                  border: "1px solid #FF9933",
                }}
              >
                ◄
              </Button>
              <Button
                type="button"
                data-ocid="rover.down_button"
                onClick={() => moveRover("backward")}
                style={{
                  background: "#1e3a5f",
                  color: "#00D4FF",
                  fontSize: "1.1rem",
                  padding: 0,
                  height: 48,
                  border: "1px solid #00D4FF",
                }}
              >
                ▼
              </Button>
              <Button
                type="button"
                data-ocid="rover.right_button"
                onClick={() => moveRover("right")}
                style={{
                  background: "#1e3a5f",
                  color: "#FF9933",
                  fontSize: "1.1rem",
                  padding: 0,
                  height: 48,
                  border: "1px solid #FF9933",
                }}
              >
                ►
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <p style={{ color: "#2a4a7f", fontSize: "0.7rem", marginTop: 32 }}>
        DEVELOPED BY INVARA GROUP OF INDUSTRIES
      </p>
    </div>
  );
}
