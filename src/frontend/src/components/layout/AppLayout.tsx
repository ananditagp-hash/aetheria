import { Toaster } from "sonner";
import { useAriaState, useLifeScore } from "../../hooks/useBackend";
import { useAppStore } from "../../store/useAppStore";
import { ARIAPresence } from "../aria/ARIAPresence";
import { LifeScore } from "../ui/life-score";
import { NavigationBar } from "./NavigationBar";

type MoodKey =
  | "calm"
  | "alert"
  | "heavy"
  | "celebratory"
  | "restMode"
  | "checkIn"
  | "growth";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const ariaMoodStore = useAppStore((s) => s.ariaMood);
  const { data: ariaState } = useAriaState();
  const { data: lifeScore = 0 } = useLifeScore();

  // ariaState.mood is an AriaMood enum — values match string union keys
  const mood = (ariaState?.mood ?? ariaMoodStore) as string as MoodKey;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop sidebar nav */}
      <NavigationBar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header
          className="sticky top-0 z-40 bg-card/80 border-b border-border/40"
          style={{ backdropFilter: "blur(20px)" }}
          data-ocid="app.header"
        >
          <div className="flex items-center justify-between px-4 md:px-6 py-3">
            {/* Life Score */}
            <LifeScore score={lifeScore} size="sm" />

            {/* ARIA centered */}
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
              <ARIAPresence mood={mood} size="sm" showLabel={false} />
            </div>

            {/* Right spacer (matches life score width) */}
            <div className="w-28" aria-hidden="true" />
          </div>
        </header>

        {/* Scrollable content */}
        <main
          className="flex-1 overflow-auto pb-20 md:pb-0"
          data-ocid="app.main_content"
        >
          {children}
        </main>
      </div>

      {/* Toast notifications */}
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "oklch(var(--popover))",
            border: "1px solid oklch(var(--border) / 0.5)",
            color: "oklch(var(--foreground))",
          },
        }}
      />
    </div>
  );
}
