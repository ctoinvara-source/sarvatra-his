import type { ReactNode } from "react";
import { Header } from "./header";
import { Sidebar } from "./sidebar";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />
        <main
          className="flex-1 overflow-y-auto overflow-x-hidden bg-background"
          data-ocid="app-layout.main"
        >
          {children}
        </main>
        <footer className="shrink-0 border-t border-border/40 bg-card px-4 py-1.5 text-center">
          <span
            className="font-mono text-[10px] tracking-widest"
            style={{ color: "#FF9933" }}
          >
            DEVELOPED BY INVARA GROUP OF INDUSTRIES
          </span>
        </footer>
      </div>
    </div>
  );
}
