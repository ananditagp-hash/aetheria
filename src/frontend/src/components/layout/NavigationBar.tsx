import { Link, useLocation } from "@tanstack/react-router";
import {
  Circle,
  Layers,
  LayoutDashboard,
  PlusCircle,
  Settings,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useAppStore } from "../../store/useAppStore";

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
  ocid: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    to: "/dashboard",
    label: "Home",
    icon: <LayoutDashboard className="w-5 h-5" />,
    ocid: "nav.dashboard_link",
  },
  {
    to: "/wheel",
    label: "Wheel",
    icon: <Circle className="w-5 h-5" />,
    ocid: "nav.wheel_link",
  },
  {
    to: "/pillar/body",
    label: "Pillars",
    icon: <Layers className="w-5 h-5" />,
    ocid: "nav.pillars_link",
  },
  {
    to: "/settings",
    label: "Settings",
    icon: <Settings className="w-5 h-5" />,
    ocid: "nav.settings_link",
  },
];

export function NavigationBar() {
  const location = useLocation();
  const setQuickLogOpen = useAppStore((s) => s.setQuickLogOpen);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex flex-col w-64 min-h-screen bg-card border-r border-border/40 py-6"
        data-ocid="nav.sidebar"
      >
        {/* Logo */}
        <div className="px-6 mb-8">
          <span className="font-display font-bold text-xl tracking-tight text-foreground">
            Aetheria
          </span>
          <p className="text-[10px] text-muted-foreground/60 mt-0.5 tracking-[0.15em] uppercase">
            Human Operating System
          </p>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 space-y-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-smooth",
                  "text-sm font-medium",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
                data-ocid={item.ocid}
                aria-current={active ? "page" : undefined}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Quick Log Button */}
        <div className="px-3 mt-4">
          <button
            type="button"
            onClick={() => setQuickLogOpen(true)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl",
              "text-sm font-medium transition-smooth",
              "bg-accent/10 text-accent hover:bg-accent/20 border border-accent/20",
            )}
            data-ocid="nav.quick_log_button"
            aria-label="Open quick log"
          >
            <PlusCircle className="w-5 h-5" />
            Quick Log
          </button>
        </div>

        {/* Footer */}
        <div className="px-6 pt-4 mt-4 border-t border-border/20">
          <p className="text-[10px] text-muted-foreground/40 leading-relaxed">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-muted-foreground transition-colors"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/90 border-t border-border/40"
        style={{ backdropFilter: "blur(20px)" }}
        aria-label="Mobile navigation"
        data-ocid="nav.mobile_bar"
      >
        <div className="flex items-center justify-around px-2 pb-safe">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex flex-col items-center gap-1 py-3 px-3 min-w-[44px] min-h-[44px] justify-center",
                  "transition-smooth",
                  active ? "text-primary" : "text-muted-foreground",
                )}
                data-ocid={item.ocid}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
              >
                {item.icon}
                <span className="text-[9px] font-medium tracking-wide">
                  {item.label}
                </span>
              </Link>
            );
          })}
          {/* FAB Quick Log */}
          <button
            type="button"
            onClick={() => setQuickLogOpen(true)}
            className={cn(
              "flex flex-col items-center gap-1 py-3 px-3 min-w-[44px] min-h-[44px] justify-center",
              "text-accent transition-smooth",
            )}
            data-ocid="nav.quick_log_button"
            aria-label="Open quick log"
          >
            <PlusCircle className="w-5 h-5" />
            <span className="text-[9px] font-medium tracking-wide">Log</span>
          </button>
        </div>
      </nav>
    </>
  );
}
