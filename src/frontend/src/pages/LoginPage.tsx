import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { ARIAPresence } from "../components/aria/ARIAPresence";
import { Button } from "../components/ui/button";

// Rotating ARIA greetings for warmth
const ARIA_GREETINGS = [
  "I've been waiting for you.",
  "Ready when you are.",
  "Let's begin.",
];

export default function LoginPage() {
  const { login, loginStatus, isAuthenticated } = useInternetIdentity();
  const navigate = useNavigate();

  const isInitializing = loginStatus === "initializing";
  const isLoggingIn = loginStatus === "logging-in";
  const isSuccess = loginStatus === "success" || isAuthenticated;

  // Once auth succeeds, navigate to dashboard — ProtectedLayout handles the rest
  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  const greetingIndex = Math.floor(Date.now() / 10000) % ARIA_GREETINGS.length;
  const greeting = ARIA_GREETINGS[greetingIndex];

  return (
    <div
      className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden"
      data-ocid="login.page"
    >
      {/* Ambient background layers */}
      <div
        className="fixed inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 90% 55% at 50% -5%, oklch(var(--primary) / 0.09) 0%, transparent 65%)",
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 110%, oklch(var(--accent) / 0.05) 0%, transparent 65%)",
        }}
      />

      <AnimatePresence mode="wait">
        {isInitializing ? (
          /* ── Initializing state ── */
          <motion.div
            key="init"
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            data-ocid="login.loading_state"
          >
            <ARIAPresence mood="restMode" size="lg" showLabel />
            <p className="text-sm text-muted-foreground animate-pulse">
              Waking up…
            </p>
          </motion.div>
        ) : isSuccess ? (
          /* ── Success / transitioning state ── */
          <motion.div
            key="success"
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            data-ocid="login.success_state"
          >
            <ARIAPresence mood="celebratory" size="lg" showLabel />
            <div className="flex flex-col items-center gap-2">
              <p className="text-base font-semibold text-foreground">
                Welcome back
              </p>
              <p className="text-sm text-muted-foreground animate-pulse">
                Opening your world…
              </p>
            </div>
          </motion.div>
        ) : (
          /* ── Main login content ── */
          <motion.div
            key="content"
            className="relative flex flex-col items-center gap-10 max-w-sm w-full"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* ARIA Presence — large, breathing */}
            <motion.div
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            >
              <ARIAPresence mood="calm" size="lg" showLabel />
              <motion.p
                className="text-xs text-muted-foreground/60 tracking-widest uppercase font-display"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {greeting}
              </motion.p>
            </motion.div>

            {/* App name + tagline */}
            <motion.div
              className="text-center space-y-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <h1 className="font-display text-5xl font-bold text-foreground tracking-tight leading-none">
                Aetheria
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed max-w-xs mx-auto">
                The quiet intelligence running beneath your life.
              </p>
            </motion.div>

            {/* Login card */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
            >
              <div
                className="card-premium w-full p-7 text-center space-y-5"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(var(--card)) 0%, oklch(var(--primary) / 0.04) 100%)",
                }}
              >
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-foreground">
                    Welcome back
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Sign in with Internet Identity to continue
                  </p>
                </div>

                <Button
                  onClick={() => login()}
                  disabled={isLoggingIn}
                  className="w-full h-11 text-sm font-semibold gap-2 relative"
                  data-ocid="login.submit_button"
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2
                        className="w-4 h-4 animate-spin"
                        aria-hidden="true"
                      />
                      Connecting…
                    </>
                  ) : (
                    "Continue with Internet Identity"
                  )}
                </Button>

                <p className="text-[11px] text-muted-foreground/50 leading-relaxed px-2">
                  Your data is private, decentralized, and fully owned by you.
                  Zero data sharing. No ads. Ever.
                </p>
              </div>
            </motion.div>

            {/* 12 Areas teaser */}
            <motion.div
              className="flex flex-wrap justify-center gap-1.5 max-w-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              aria-hidden="true"
            >
              {[
                "🧠",
                "💪",
                "✨",
                "🎨",
                "❤️",
                "👨‍👩‍👧",
                "🤝",
                "🌍",
                "💼",
                "💰",
                "🗺️",
                "🏡",
              ].map((emoji, i) => (
                <motion.span
                  key={emoji}
                  className="text-lg opacity-30 hover:opacity-60 transition-opacity cursor-default select-none"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 0.3, scale: 1 }}
                  transition={{ delay: 0.75 + i * 0.04, duration: 0.3 }}
                  title="12 Areas of Life"
                >
                  {emoji}
                </motion.span>
              ))}
            </motion.div>

            {/* Footer */}
            <motion.p
              className="text-[10px] text-muted-foreground/30 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-muted-foreground transition-colors"
              >
                Built with love using caffeine.ai
              </a>
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
