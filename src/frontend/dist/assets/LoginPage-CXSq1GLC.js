import { c as createLucideIcon, Y as useInternetIdentity, u as useNavigate, r as reactExports, j as jsxRuntimeExports, m as motion, A as ARIAPresence } from "./index-DjarlSE5.js";
import { B as Button } from "./button-C8U0RFcu.js";
import { A as AnimatePresence } from "./index-BtJpZgsP.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
const ARIA_GREETINGS = [
  "I've been waiting for you.",
  "Ready when you are.",
  "Let's begin."
];
function LoginPage() {
  const { login, loginStatus, isAuthenticated } = useInternetIdentity();
  const navigate = useNavigate();
  const isInitializing = loginStatus === "initializing";
  const isLoggingIn = loginStatus === "logging-in";
  const isSuccess = loginStatus === "success" || isAuthenticated;
  reactExports.useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);
  const greetingIndex = Math.floor(Date.now() / 1e4) % ARIA_GREETINGS.length;
  const greeting = ARIA_GREETINGS[greetingIndex];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden",
      "data-ocid": "login.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 pointer-events-none",
            "aria-hidden": "true",
            style: {
              background: "radial-gradient(ellipse 90% 55% at 50% -5%, oklch(var(--primary) / 0.09) 0%, transparent 65%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 pointer-events-none",
            "aria-hidden": "true",
            style: {
              background: "radial-gradient(ellipse 60% 40% at 50% 110%, oklch(var(--accent) / 0.05) 0%, transparent 65%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: isInitializing ? (
          /* ── Initializing state ── */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "flex flex-col items-center gap-6",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 0.4 },
              "data-ocid": "login.loading_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ARIAPresence, { mood: "restMode", size: "lg", showLabel: true }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground animate-pulse", children: "Waking up…" })
              ]
            },
            "init"
          )
        ) : isSuccess ? (
          /* ── Success / transitioning state ── */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "flex flex-col items-center gap-6",
              initial: { opacity: 0, scale: 0.95 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0 },
              transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              "data-ocid": "login.success_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ARIAPresence, { mood: "celebratory", size: "lg", showLabel: true }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: "Welcome back" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground animate-pulse", children: "Opening your world…" })
                ] })
              ]
            },
            "success"
          )
        ) : (
          /* ── Main login content ── */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "relative flex flex-col items-center gap-10 max-w-sm w-full",
              initial: { opacity: 0, y: 28 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -16 },
              transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    className: "flex flex-col items-center gap-3",
                    initial: { opacity: 0, scale: 0.85 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { duration: 0.8, delay: 0.1, ease: "easeOut" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ARIAPresence, { mood: "calm", size: "lg", showLabel: true }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.p,
                        {
                          className: "text-xs text-muted-foreground/60 tracking-widest uppercase font-display",
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          transition: { delay: 0.6 },
                          children: greeting
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    className: "text-center space-y-3",
                    initial: { opacity: 0, y: 12 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.6, delay: 0.25 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl font-bold text-foreground tracking-tight leading-none", children: "Aetheria" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base text-muted-foreground leading-relaxed max-w-xs mx-auto", children: "The quiet intelligence running beneath your life." })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "w-full",
                    initial: { opacity: 0, y: 16 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.55, delay: 0.4 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "card-premium w-full p-7 text-center space-y-5",
                        style: {
                          background: "linear-gradient(135deg, oklch(var(--card)) 0%, oklch(var(--primary) / 0.04) 100%)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Welcome back" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Sign in with Internet Identity to continue" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              onClick: () => login(),
                              disabled: isLoggingIn,
                              className: "w-full h-11 text-sm font-semibold gap-2 relative",
                              "data-ocid": "login.submit_button",
                              children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  LoaderCircle,
                                  {
                                    className: "w-4 h-4 animate-spin",
                                    "aria-hidden": "true"
                                  }
                                ),
                                "Connecting…"
                              ] }) : "Continue with Internet Identity"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground/50 leading-relaxed px-2", children: "Your data is private, decentralized, and fully owned by you. Zero data sharing. No ads. Ever." })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "flex flex-wrap justify-center gap-1.5 max-w-xs",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 0.75 },
                    "aria-hidden": "true",
                    children: [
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
                      "🏡"
                    ].map((emoji, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        className: "text-lg opacity-30 hover:opacity-60 transition-opacity cursor-default select-none",
                        initial: { opacity: 0, scale: 0.5 },
                        animate: { opacity: 0.3, scale: 1 },
                        transition: { delay: 0.75 + i * 0.04, duration: 0.3 },
                        title: "12 Areas of Life",
                        children: emoji
                      },
                      emoji
                    ))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.p,
                  {
                    className: "text-[10px] text-muted-foreground/30 text-center",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 1 },
                    children: [
                      "© ",
                      (/* @__PURE__ */ new Date()).getFullYear(),
                      ".",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "hover:text-muted-foreground transition-colors",
                          children: "Built with love using caffeine.ai"
                        }
                      )
                    ]
                  }
                )
              ]
            },
            "content"
          )
        ) })
      ]
    }
  );
}
export {
  LoginPage as default
};
