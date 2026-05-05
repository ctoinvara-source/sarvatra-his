import { r as reactExports, j as jsxRuntimeExports, a as cn } from "./index-C4gxevNM.js";
import { B as Button } from "./button-BmoEld88.js";
import { C as Card } from "./card-BcDBQwCz.js";
import { P as Primitive } from "./index-e8T362RA.js";
import { s as simulate6DTrajectory, d as detectCollisionRisks } from "./trajectory-engine-DBdcGs-V.js";
import "./index-BdlUFbuc.js";
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
const VEHICLE_DEFAULTS = {
  PSLV: { altitude: 600, mass: 295e3, thrust: 4430, drag: 0.3 },
  GSLV: { altitude: 36e3, mass: 414750, thrust: 7340, drag: 0.32 },
  "RLV-TD": { altitude: 70, mass: 11e3, thrust: 740, drag: 0.28 },
  ROVER: { altitude: 10, mass: 1500, thrust: 0, drag: 0.4 }
};
function TrajectorySimPage() {
  const [vehicle, setVehicle] = reactExports.useState("PSLV");
  const [launchAngle, setLaunchAngle] = reactExports.useState("90");
  const [initVelocity, setInitVelocity] = reactExports.useState("0");
  const [windBias, setWindBias] = reactExports.useState("15");
  const [result, setResult] = reactExports.useState(null);
  const [running, setRunning] = reactExports.useState(false);
  function runSimulation() {
    setRunning(true);
    const defaults = VEHICLE_DEFAULTS[vehicle];
    const params = {
      vehicleType: vehicle,
      altitude: defaults.altitude ?? 600,
      azimuth: Number.parseFloat(launchAngle) || 90,
      windSpeed: Number.parseFloat(windBias) || 15,
      windAzimuth: 270,
      mass: defaults.mass ?? 295e3,
      thrust: defaults.thrust ?? 4430,
      drag: defaults.drag ?? 0.3
    };
    setTimeout(() => {
      const trajectory = simulate6DTrajectory(params);
      const risks = detectCollisionRisks(trajectory);
      const maxAlt = Math.max(...trajectory.map((p) => p.altitude));
      const last = trajectory[trajectory.length - 1];
      const landingDist = Math.sqrt(last.x ** 2 + last.y ** 2);
      const flightTime = last.time;
      const hasCritical = risks.some(
        (r) => r.riskLevel === "critical" || r.riskLevel === "high"
      );
      const hasMedium = risks.some((r) => r.riskLevel === "medium");
      const riskLevel = hasCritical ? "HIGH RISK" : hasMedium ? "MEDIUM RISK" : "LOW RISK";
      setResult({
        maxAltitude: maxAlt,
        landingDistance: landingDist,
        flightTime,
        vehicle,
        riskLevel
      });
      setRunning(false);
    }, 600);
  }
  const riskColor = (result == null ? void 0 : result.riskLevel) === "HIGH RISK" ? "#ff3333" : (result == null ? void 0 : result.riskLevel) === "MEDIUM RISK" ? "#FF9933" : "#138808";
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
              children: "🛰 TRAJECTORY SIMULATION – SITARA MODE"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "#FF9933", fontSize: "0.8rem", marginTop: 4 }, children: "SARVATRA HIS · ISRO-inspired 6D Trajectory Prediction" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-1 gap-6 md:grid-cols-2",
            style: { maxWidth: 900 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Card,
                {
                  style: {
                    background: "#111827",
                    border: "1px solid #1e3a5f",
                    padding: 24
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h2",
                      {
                        style: {
                          color: "#00D4FF",
                          fontWeight: 700,
                          marginBottom: 20,
                          fontSize: "0.9rem",
                          letterSpacing: "0.08em"
                        },
                        children: "LAUNCH PARAMETERS"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            style: {
                              color: "#FF9933",
                              fontSize: "0.75rem",
                              letterSpacing: "0.1em"
                            },
                            children: "VEHICLE TYPE"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "select",
                          {
                            "data-ocid": "trajectory.vehicle_select",
                            value: vehicle,
                            onChange: (e) => setVehicle(e.target.value),
                            style: {
                              marginTop: 6,
                              width: "100%",
                              background: "#0D1F35",
                              border: "1px solid #1e3a5f",
                              color: "#E8EAF0",
                              padding: "8px 12px",
                              borderRadius: 4,
                              fontFamily: "monospace",
                              fontSize: "0.9rem"
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "PSLV", children: "PSLV — Polar Satellite Launch Vehicle" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "GSLV", children: "GSLV — Geosynchronous SLV" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "RLV-TD", children: "RLV-TD — Reusable Launch Vehicle" })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            style: {
                              color: "#FF9933",
                              fontSize: "0.75rem",
                              letterSpacing: "0.1em"
                            },
                            children: "LAUNCH ANGLE (°)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            "data-ocid": "trajectory.launch_angle_input",
                            type: "number",
                            value: launchAngle,
                            onChange: (e) => setLaunchAngle(e.target.value),
                            min: "0",
                            max: "180",
                            style: {
                              marginTop: 6,
                              width: "100%",
                              background: "#0D1F35",
                              border: "1px solid #1e3a5f",
                              color: "#E8EAF0",
                              padding: "8px 12px",
                              borderRadius: 4,
                              fontFamily: "monospace",
                              fontSize: "0.9rem"
                            }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            style: {
                              color: "#FF9933",
                              fontSize: "0.75rem",
                              letterSpacing: "0.1em"
                            },
                            children: "INITIAL VELOCITY (m/s)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            "data-ocid": "trajectory.init_velocity_input",
                            type: "number",
                            value: initVelocity,
                            onChange: (e) => setInitVelocity(e.target.value),
                            min: "0",
                            style: {
                              marginTop: 6,
                              width: "100%",
                              background: "#0D1F35",
                              border: "1px solid #1e3a5f",
                              color: "#E8EAF0",
                              padding: "8px 12px",
                              borderRadius: 4,
                              fontFamily: "monospace",
                              fontSize: "0.9rem"
                            }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            style: {
                              color: "#FF9933",
                              fontSize: "0.75rem",
                              letterSpacing: "0.1em"
                            },
                            children: "WIND BIAS (m/s)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            "data-ocid": "trajectory.wind_bias_input",
                            type: "number",
                            value: windBias,
                            onChange: (e) => setWindBias(e.target.value),
                            min: "0",
                            style: {
                              marginTop: 6,
                              width: "100%",
                              background: "#0D1F35",
                              border: "1px solid #1e3a5f",
                              color: "#E8EAF0",
                              padding: "8px 12px",
                              borderRadius: 4,
                              fontFamily: "monospace",
                              fontSize: "0.9rem"
                            }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          "data-ocid": "trajectory.run_simulation_button",
                          type: "button",
                          disabled: running,
                          onClick: runSimulation,
                          style: {
                            background: running ? "#1e3a5f" : "#00D4FF",
                            color: "#0A0E1A",
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            fontSize: "0.85rem",
                            border: "none",
                            padding: "10px 0"
                          },
                          children: running ? "⏳ RUNNING SIMULATION..." : "▶ RUN SIMULATION"
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Card,
                {
                  style: {
                    background: "#111827",
                    border: "1px solid #1e3a5f",
                    padding: 24
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h2",
                      {
                        style: {
                          color: "#00D4FF",
                          fontWeight: 700,
                          marginBottom: 20,
                          fontSize: "0.9rem",
                          letterSpacing: "0.08em"
                        },
                        children: "SIMULATION RESULTS"
                      }
                    ),
                    !result ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        "data-ocid": "trajectory.empty_state",
                        style: {
                          color: "#4a6fa5",
                          textAlign: "center",
                          marginTop: 60,
                          fontSize: "0.85rem"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "2.5rem", marginBottom: 12 }, children: "🛰" }),
                          "Enter parameters and press RUN SIMULATION"
                        ]
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "trajectory.results_table", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "table",
                        {
                          style: {
                            width: "100%",
                            borderCollapse: "collapse",
                            fontFamily: "monospace"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderBottom: "1px solid #1e3a5f" }, children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "th",
                                {
                                  style: {
                                    color: "#FF9933",
                                    fontSize: "0.75rem",
                                    letterSpacing: "0.1em",
                                    padding: "8px 0",
                                    textAlign: "left"
                                  },
                                  children: "PARAMETER"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "th",
                                {
                                  style: {
                                    color: "#FF9933",
                                    fontSize: "0.75rem",
                                    letterSpacing: "0.1em",
                                    padding: "8px 0",
                                    textAlign: "right"
                                  },
                                  children: "VALUE"
                                }
                              )
                            ] }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [
                              { label: "Vehicle", value: result.vehicle },
                              {
                                label: "Max Altitude",
                                value: `${result.maxAltitude.toFixed(1)} km`
                              },
                              {
                                label: "Landing Distance",
                                value: `${result.landingDistance.toFixed(1)} km`
                              },
                              {
                                label: "Flight Time",
                                value: `${Math.floor(result.flightTime / 60)}m ${Math.round(result.flightTime % 60)}s`
                              },
                              {
                                label: "Risk Level",
                                value: result.riskLevel,
                                color: riskColor
                              }
                            ].map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "tr",
                              {
                                "data-ocid": `trajectory.result_row.${i + 1}`,
                                style: { borderBottom: "1px solid #0d1f35" },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "td",
                                    {
                                      style: {
                                        padding: "10px 0",
                                        color: "#8fa8cc",
                                        fontSize: "0.85rem"
                                      },
                                      children: row.label
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "td",
                                    {
                                      style: {
                                        padding: "10px 0",
                                        textAlign: "right",
                                        color: row.color ?? "#E8EAF0",
                                        fontWeight: row.color ? 700 : 400,
                                        fontSize: "0.9rem"
                                      },
                                      children: row.value
                                    }
                                  )
                                ]
                              },
                              row.label
                            )) })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            marginTop: 20,
                            padding: "12px 16px",
                            background: "#0D1F35",
                            borderRadius: 4,
                            borderLeft: `3px solid ${riskColor}`,
                            fontSize: "0.78rem",
                            color: "#8fa8cc"
                          },
                          children: "✅ SITARA 6D simulation complete. Data based on ISRO vehicle profiles (PSLV/GSLV/RLV-TD)."
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "#2a4a7f", fontSize: "0.7rem", marginTop: 32 }, children: "DEVELOPED BY INVARA GROUP OF INDUSTRIES" })
      ]
    }
  );
}
export {
  TrajectorySimPage as default
};
