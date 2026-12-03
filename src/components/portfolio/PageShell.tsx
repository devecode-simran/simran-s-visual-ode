import { useEffect, type ReactNode } from "react";

export function PageShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("js-ready");
  }, []);

  return (
    <div className="page-shell relative min-h-screen overflow-x-clip">
      <div className="page-shell__blob page-shell__blob--1" aria-hidden />
      <div className="page-shell__blob page-shell__blob--2" aria-hidden />
      <div className="page-shell__grid" aria-hidden />
      {children}
    </div>
  );
}
