import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export default function LoadingScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate({ to: "/dashboard/master" }), 3600);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="relative min-h-screen w-full flex flex-col items-center justify-between overflow-hidden"
      style={{ background: "#0A0E1A" }}
      data-ocid="loading.page"
    >
      {/* Flag stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-1 flex z-10"
        aria-hidden="true"
      >
        <div className="flex-1" style={{ background: "#FF9933" }} />
        <div className="flex-1 bg-white" />
        <div className="flex-1" style={{ background: "#138808" }} />
      </div>

      {/* Stars */}
      <div
        className="stars-bg absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-8 px-6">
        {/* Rocket */}
        <div className="rocket-fly text-6xl select-none" aria-label="Rocket">
          🚀
        </div>

        {/* Title */}
        <div className="flex flex-col items-center gap-2 text-center">
          <h1
            className="font-display font-bold text-3xl md:text-4xl tracking-tight"
            style={{ color: "#FFFFFF", textShadow: "0 0 20px #00D4FF60" }}
          >
            SARVATRA SYSTEM
          </h1>
          <p
            className="font-mono text-sm tracking-widest"
            style={{ color: "#00D4FF" }}
            data-ocid="loading.loading_state"
          >
            Initializing Mission Systems...
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-sm flex flex-col gap-2">
          <div className="flex justify-between">
            <span
              className="font-mono text-xs tracking-widest"
              style={{ color: "rgba(200,220,255,0.4)" }}
            >
              BOOT SEQUENCE
            </span>
            <span className="font-mono text-xs" style={{ color: "#FF9933" }}>
              LOADING
            </span>
          </div>
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ background: "oklch(0.15 0.05 230)" }}
          >
            <div className="progress-fill h-full rounded-full" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex flex-col items-center gap-1 pb-6">
        <div className="flex mb-2" aria-hidden="true">
          <div className="w-16 h-0.5" style={{ background: "#FF9933" }} />
          <div className="w-16 h-0.5 bg-white opacity-60" />
          <div className="w-16 h-0.5" style={{ background: "#138808" }} />
        </div>
        <p
          className="font-mono text-xs tracking-widest"
          style={{ color: "#FF9933" }}
          data-ocid="loading.copyright"
        >
          DEVELOPED BY INVARA GROUP OF INDUSTRIES
        </p>
      </div>

      <style>{`
        .stars-bg {
          background-image:
            radial-gradient(1px 1px at 10% 15%, rgba(200,220,255,0.8) 0%, transparent 100%),
            radial-gradient(1px 1px at 25% 45%, rgba(200,220,255,0.6) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 40% 10%, rgba(200,220,255,0.9) 0%, transparent 100%),
            radial-gradient(1px 1px at 55% 70%, rgba(200,220,255,0.7) 0%, transparent 100%),
            radial-gradient(1px 1px at 70% 30%, rgba(200,220,255,0.5) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 80% 55%, rgba(200,220,255,0.8) 0%, transparent 100%),
            radial-gradient(1px 1px at 90% 80%, rgba(200,220,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 15% 85%, rgba(200,220,255,0.7) 0%, transparent 100%);
        }
        @keyframes progress-fill-anim {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .progress-fill {
          background: linear-gradient(90deg, #FF9933 0%, #ffb347 100%);
          box-shadow: 0 0 8px #FF993360;
          animation: progress-fill-anim 3s linear forwards;
        }
        @keyframes rocket-launch {
          0%   { transform: translateY(0) scale(1); }
          50%  { transform: translateY(-12px) scale(1.05); }
          100% { transform: translateY(0) scale(1); }
        }
        .rocket-fly {
          animation: rocket-launch 1.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .progress-fill { animation: none; width: 100%; }
          .rocket-fly { animation: none; }
        }
      `}</style>
    </div>
  );
}
