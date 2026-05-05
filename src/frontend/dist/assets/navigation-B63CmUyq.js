import { u as useActor, r as reactExports, j as jsxRuntimeExports, b as createActor } from "./index-C4gxevNM.js";
import { s as simulate6DTrajectory } from "./trajectory-engine-DBdcGs-V.js";
const FIELD_BASE = "w-full bg-[#0a0f1a] border border-[#1e3a5f] text-[#e0f0ff] rounded px-3 py-2 focus:outline-none focus:border-[#00D4FF] placeholder-[#3a5a7a]";
const LABEL_BASE = "block text-xs font-bold text-[#00D4FF] mb-1 tracking-widest uppercase";
const SECTION = "bg-[#060c18] border border-[#1e3a5f] rounded-lg p-6 mb-6";
const BTN = "px-6 py-2 rounded font-bold text-sm tracking-widest uppercase transition-all duration-200";
function NavigationPage() {
  const { actor } = useActor(createActor);
  const [altitude, setAltitude] = reactExports.useState("");
  const [velocity, setVelocity] = reactExports.useState("");
  const [heading, setHeading] = reactExports.useState("");
  const [lat, setLat] = reactExports.useState("");
  const [lon, setLon] = reactExports.useState("");
  const [fuelLevel, setFuelLevel] = reactExports.useState("");
  const [saveMsg, setSaveMsg] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [vehicleType, setVehicleType] = reactExports.useState("PSLV");
  const [launchAngle, setLaunchAngle] = reactExports.useState("85");
  const [initVelocity, setInitVelocity] = reactExports.useState("450");
  const [simResult, setSimResult] = reactExports.useState(null);
  const [running, setRunning] = reactExports.useState(false);
  async function handleSave(e) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      const data = {
        id: `nav-${Date.now()}`,
        altitude: Number(altitude),
        velocity: Number(velocity),
        heading: Number(heading),
        latitude: Number(lat),
        longitude: Number(lon),
        fuelLevel: Number(fuelLevel),
        timestamp: BigInt(Date.now())
      };
      await actor.saveNavigationData(data);
      setSaveMsg("Data saved successfully!");
    } catch {
      setSaveMsg("Error saving data. Please try again.");
    } finally {
      setSaving(false);
    }
  }
  function handleRunSim(e) {
    e.preventDefault();
    setRunning(true);
    setSimResult(null);
    setTimeout(() => {
      var _a;
      const points = simulate6DTrajectory({
        vehicleType,
        azimuth: Number(launchAngle),
        windSpeed: 8,
        windAzimuth: 45,
        mass: vehicleType === "PSLV" ? 32e4 : vehicleType === "GSLV" ? 415e3 : 10500,
        drag: 0.3
      });
      const maxAlt = Math.max(...points.map((p) => p.altitude));
      const flightTime = ((_a = points[points.length - 1]) == null ? void 0 : _a.time) ?? 0;
      const last = points[points.length - 1];
      const landingDist = last ? Math.sqrt(last.x * last.x + last.y * last.y) : 0;
      setSimResult({
        maxAltitude: Math.round(maxAlt),
        flightTime: Math.round(flightTime),
        landingDistance: Math.round(landingDist),
        status: maxAlt > 100 ? "NOMINAL" : "WARNING"
      });
      setRunning(false);
    }, 600);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#030810] text-[#e0f0ff] p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold tracking-[0.2em] text-[#00D4FF] uppercase", children: "Navigation & Flight Dynamics" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#4a7a9b] mt-1 tracking-wider", children: "ISRO Mission Control — Navigation Department" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: SECTION, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5", children: "📡 Data Entry" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSave, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-altitude", className: LABEL_BASE, children: "Altitude (km)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "nav-altitude",
                "data-ocid": "nav.altitude.input",
                type: "number",
                placeholder: "e.g. 450",
                className: FIELD_BASE,
                value: altitude,
                onChange: (e) => setAltitude(e.target.value),
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-velocity", className: LABEL_BASE, children: "Velocity (km/s)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "nav-velocity",
                "data-ocid": "nav.velocity.input",
                type: "number",
                placeholder: "e.g. 7.8",
                step: "0.01",
                className: FIELD_BASE,
                value: velocity,
                onChange: (e) => setVelocity(e.target.value),
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-heading", className: LABEL_BASE, children: "Heading (°)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "nav-heading",
                "data-ocid": "nav.heading.input",
                type: "number",
                placeholder: "e.g. 92",
                className: FIELD_BASE,
                value: heading,
                onChange: (e) => setHeading(e.target.value),
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-lat", className: LABEL_BASE, children: "Latitude (°)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "nav-lat",
                "data-ocid": "nav.lat.input",
                type: "number",
                placeholder: "e.g. 13.7",
                step: "0.0001",
                className: FIELD_BASE,
                value: lat,
                onChange: (e) => setLat(e.target.value),
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-lon", className: LABEL_BASE, children: "Longitude (°)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "nav-lon",
                "data-ocid": "nav.lon.input",
                type: "number",
                placeholder: "e.g. 80.2",
                step: "0.0001",
                className: FIELD_BASE,
                value: lon,
                onChange: (e) => setLon(e.target.value),
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-fuel", className: LABEL_BASE, children: "Fuel Level (%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "nav-fuel",
                "data-ocid": "nav.fuel.input",
                type: "number",
                placeholder: "e.g. 78",
                min: "0",
                max: "100",
                className: FIELD_BASE,
                value: fuelLevel,
                onChange: (e) => setFuelLevel(e.target.value),
                required: true
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              "data-ocid": "nav.save_button",
              type: "submit",
              disabled: saving,
              className: `${BTN} bg-[#00D4FF] text-[#030810] hover:bg-[#00b8e0] disabled:opacity-50`,
              children: saving ? "Saving..." : "Save Data"
            }
          ),
          saveMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-sm font-semibold ${saveMsg.includes("Error") ? "text-red-400" : "text-[#138808]"}`,
              children: saveMsg
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: SECTION, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5", children: "🚀 Simulation Lab — SITARA Mode" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleRunSim, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-vehicle", className: LABEL_BASE, children: "Vehicle Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                id: "nav-vehicle",
                "data-ocid": "nav.vehicle_type.select",
                className: FIELD_BASE,
                value: vehicleType,
                onChange: (e) => setVehicleType(e.target.value),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "PSLV", children: "PSLV" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "GSLV", children: "GSLV" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "RLV-TD", children: "RLV-TD" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-angle", className: LABEL_BASE, children: "Launch Angle (°)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "nav-angle",
                "data-ocid": "nav.launch_angle.input",
                type: "number",
                className: FIELD_BASE,
                value: launchAngle,
                onChange: (e) => setLaunchAngle(e.target.value),
                min: "0",
                max: "90",
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "nav-initv", className: LABEL_BASE, children: "Initial Velocity (m/s)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "nav-initv",
                "data-ocid": "nav.init_velocity.input",
                type: "number",
                className: FIELD_BASE,
                value: initVelocity,
                onChange: (e) => setInitVelocity(e.target.value),
                min: "0",
                required: true
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            "data-ocid": "nav.run_sim.button",
            type: "submit",
            disabled: running,
            className: `${BTN} bg-[#FF9933] text-[#030810] hover:bg-[#e07700] disabled:opacity-50`,
            children: running ? "Running..." : "Run Sim"
          }
        )
      ] }),
      simResult && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-bold tracking-widest text-[#00D4FF] uppercase mb-3", children: "Simulation Results" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "table",
          {
            className: "w-full text-sm border-collapse",
            "data-ocid": "nav.sim_results.table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-[#1e3a5f]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 px-3 text-[#4a7a9b] font-semibold uppercase text-xs tracking-wider", children: "Parameter" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 px-3 text-[#4a7a9b] font-semibold uppercase text-xs tracking-wider", children: "Value" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-[#0e1f33]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-3 text-[#a0c4e0]", children: "Max Altitude" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 px-3 text-right font-mono text-[#e0f0ff]", children: [
                    simResult.maxAltitude,
                    " km"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-[#0e1f33]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-3 text-[#a0c4e0]", children: "Flight Time" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 px-3 text-right font-mono text-[#e0f0ff]", children: [
                    simResult.flightTime,
                    " s"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-[#0e1f33]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-3 text-[#a0c4e0]", children: "Landing Distance" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 px-3 text-right font-mono text-[#e0f0ff]", children: [
                    simResult.landingDistance,
                    " km"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-3 text-[#a0c4e0]", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-bold tracking-wider text-xs px-2 py-1 rounded ${simResult.status === "NOMINAL" ? "bg-[#138808]/20 text-[#138808]" : "bg-[#FF9933]/20 text-[#FF9933]"}`,
                      children: simResult.status
                    }
                  ) })
                ] })
              ] })
            ]
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-[10px] text-[#1e3a5f] tracking-widest mt-4", children: "DEVELOPED BY INVARA GROUP OF INDUSTRIES" })
  ] });
}
export {
  NavigationPage as default
};
