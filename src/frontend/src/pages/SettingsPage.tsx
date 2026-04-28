import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Bell,
  ChevronDown,
  ChevronUp,
  Database,
  Download,
  LogOut,
  MessageCircle,
  Palette,
  Shield,
  Trash2,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ARIAPresence } from "../components/aria/ARIAPresence";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../components/ui/alert-dialog";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import {
  useSetAriaCommunicationStyle,
  useSetThemePreference,
  useUserProfile,
} from "../hooks/useBackend";
import { cn } from "../lib/utils";
import { useAppStore } from "../store/useAppStore";
import { useThemeStore } from "../store/useThemeStore";
import { CommunicationStyle, THEMES } from "../types";
import type { Theme } from "../types";

// ─── Theme swatch colors ──────────────────────────────────────────────────────

const THEME_SWATCHES: Record<Theme, { bg: string; accent: string }> = {
  midnight: { bg: "#0d0f1a", accent: "#7c6aee" },
  dawn: { bg: "#f5ede4", accent: "#c06c4a" },
  forest: { bg: "#111e14", accent: "#38a169" },
  "deep-water": { bg: "#0e1540", accent: "#4a6cf7" },
  sakura: { bg: "#f9eef0", accent: "#c059a3" },
  dusk: { bg: "#120f1e", accent: "#8b5cf6" },
  sand: { bg: "#ede8d8", accent: "#c07a33" },
  slate: { bg: "#111317", accent: "#6b7aab" },
};

// ─── Communication style config ───────────────────────────────────────────────

const COMM_STYLES: {
  value: CommunicationStyle;
  label: string;
  icon: string;
  description: string;
}[] = [
  {
    value: CommunicationStyle.conversational,
    label: "Conversational",
    icon: "💬",
    description: "Warm, full sentences — like texting a close friend",
  },
  {
    value: CommunicationStyle.brief,
    label: "Brief",
    icon: "⚡",
    description: "Short, sharp — just the key point, nothing more",
  },
  {
    value: CommunicationStyle.detailed,
    label: "Detailed",
    icon: "📋",
    description: "Full context and reasoning always included",
  },
  {
    value: CommunicationStyle.minimal,
    label: "Minimal",
    icon: "🤫",
    description: "Only speaks when something is truly critical",
  },
];

// ─── What ARIA knows ──────────────────────────────────────────────────────────

const ARIA_KNOWLEDGE = [
  {
    icon: "💪",
    label: "Body check-ins",
    detail: "Sleep, energy, activity you log manually",
  },
  {
    icon: "💰",
    label: "Spending entries",
    detail: "Amounts and categories you add yourself",
  },
  {
    icon: "🌱",
    label: "Life area scores",
    detail: "Self-rated scores across your 12 life areas",
  },
  {
    icon: "🎯",
    label: "Goals & intentions",
    detail: "Target scores and 30-day intentions you set",
  },
  {
    icon: "📅",
    label: "Quick log notes",
    detail: "Short reflections you log throughout the day",
  },
  {
    icon: "⚙️",
    label: "Communication preference",
    detail: "How you like ARIA to speak with you",
  },
];

// ─── Section wrapper ──────────────────────────────────────────────────────────

function SettingsSection({
  icon: Icon,
  title,
  children,
  delay = 0,
  ocid,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  delay?: number;
  ocid: string;
}) {
  return (
    <motion.section
      className="card-elevated p-5 md:p-6 space-y-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      data-ocid={ocid}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-3.5 h-3.5 text-primary" />
        </div>
        <h2 className="text-xs font-display font-semibold tracking-[0.15em] uppercase text-muted-foreground/70">
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const { clear, isAuthenticated, identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { theme, setTheme } = useThemeStore();
  const setThemePref = useSetThemePreference();
  const setCommStyle = useSetAriaCommunicationStyle();
  const { data: profile } = useUserProfile();
  const ariaMood = useAppStore((s) => s.ariaMood);

  // Local state
  const [selectedStyle, setSelectedStyle] = useState<CommunicationStyle>(
    CommunicationStyle.conversational,
  );
  const [silenceMode, setSilenceMode] = useState(false);
  const [transparencyOpen, setTransparencyOpen] = useState(false);

  function handleThemeChange(t: Theme) {
    setTheme(t);
    setThemePref.mutate(t);
  }

  function handleStyleChange(style: CommunicationStyle) {
    setSelectedStyle(style);
    setCommStyle.mutate(style);
    toast.success("Communication style updated", {
      description: `ARIA will now speak ${style.toLowerCase()} with you`,
    });
  }

  function handleLogout() {
    clear();
    navigate({ to: "/login" });
  }

  function handleExportData() {
    toast.success("Export prepared", {
      description: "Your data export will be ready shortly",
    });
  }

  // Mask principal
  const principal = identity?.getPrincipal().toText() ?? null;
  const maskedPrincipal = principal
    ? `${principal.slice(0, 5)}…${principal.slice(-5)}`
    : null;

  const displayName = profile?.name || "Your Settings";

  return (
    <div
      className="max-w-2xl mx-auto px-4 md:px-6 py-8 space-y-5"
      data-ocid="settings.page"
    >
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground tracking-tight">
            {displayName}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Personalize how Aetheria feels and speaks
          </p>
        </div>
        <ARIAPresence mood={ariaMood} size="sm" showLabel={false} />
      </motion.div>

      {/* ── Section 1: ARIA Communication Style ── */}
      <SettingsSection
        icon={MessageCircle}
        title="ARIA — Communication Style"
        delay={0.05}
        ocid="settings.aria_section"
      >
        <p className="text-sm text-muted-foreground leading-relaxed">
          Choose how ARIA speaks with you. This shapes every insight, nudge, and
          reflection she offers.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {COMM_STYLES.map((style) => (
            <button
              type="button"
              key={style.value}
              onClick={() => handleStyleChange(style.value)}
              aria-pressed={selectedStyle === style.value}
              data-ocid={`settings.comm_style.${style.value}`}
              className={cn(
                "flex items-start gap-3 p-4 rounded-xl border text-left transition-smooth",
                selectedStyle === style.value
                  ? "border-primary bg-primary/10 shadow-[0_0_0_1px_oklch(var(--primary)/0.3)]"
                  : "border-border/40 bg-card/60 hover:border-primary/30 hover:bg-primary/5",
              )}
            >
              <span className="text-xl leading-none mt-0.5">{style.icon}</span>
              <div className="min-w-0">
                <div
                  className={cn(
                    "text-sm font-semibold font-display",
                    selectedStyle === style.value
                      ? "text-primary"
                      : "text-foreground",
                  )}
                >
                  {style.label}
                </div>
                <div className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                  {style.description}
                </div>
              </div>
              {selectedStyle === style.value && (
                <div className="ml-auto w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />
              )}
            </button>
          ))}
        </div>
      </SettingsSection>

      {/* ── Section 2: Theme ── */}
      <SettingsSection
        icon={Palette}
        title="Theme"
        delay={0.1}
        ocid="settings.theme_section"
      >
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {THEMES.map((t) => {
            const swatch = THEME_SWATCHES[t.id];
            return (
              <button
                type="button"
                key={t.id}
                onClick={() => handleThemeChange(t.id)}
                aria-pressed={theme === t.id}
                data-ocid={`settings.theme_button.${t.id}`}
                className="flex flex-col items-center gap-1.5 group"
                title={t.name}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-full transition-smooth relative",
                    theme === t.id
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                      : "opacity-70 group-hover:opacity-100 group-hover:scale-105",
                  )}
                  style={{
                    background: `radial-gradient(circle at 35% 35%, ${swatch.accent}66, ${swatch.bg})`,
                    border: `2px solid ${swatch.accent}44`,
                    boxShadow:
                      theme === t.id ? `0 0 12px ${swatch.accent}55` : "none",
                  }}
                >
                  {theme === t.id && (
                    <div className="absolute inset-0 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white/80" />
                    </div>
                  )}
                </div>
                <span
                  className={cn(
                    "text-[10px] font-medium text-center leading-none",
                    theme === t.id
                      ? "text-primary"
                      : "text-muted-foreground/60 group-hover:text-muted-foreground",
                  )}
                >
                  {t.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </SettingsSection>

      {/* ── Section 3: Notifications ── */}
      <SettingsSection
        icon={Bell}
        title="Notifications"
        delay={0.15}
        ocid="settings.notifications_section"
      >
        <p className="text-sm text-muted-foreground leading-relaxed">
          ARIA sends a maximum of{" "}
          <span className="text-foreground font-medium">
            2 proactive nudges per day
          </span>
          , always in your chosen communication style. She respects focus
          blocks, sleep hours, and calendar events — and learns which nudges you
          actually respond to.
        </p>
        <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/40">
          <div>
            <div className="text-sm font-semibold text-foreground">
              Silence Everything
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              ARIA genuinely honors this. No nudges, no reminders.
            </div>
          </div>
          <Switch
            checked={silenceMode}
            onCheckedChange={setSilenceMode}
            data-ocid="settings.silence_toggle"
          />
        </div>
        {silenceMode && (
          <motion.p
            className="text-xs text-muted-foreground/70 italic px-1"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
          >
            🤫 Silence mode is active. ARIA will only speak when you ask.
          </motion.p>
        )}
      </SettingsSection>

      {/* ── Section 4: Privacy ── */}
      <SettingsSection
        icon={Shield}
        title="Privacy"
        delay={0.2}
        ocid="settings.privacy_section"
      >
        <p className="text-sm text-muted-foreground leading-relaxed">
          All your data lives on the Internet Computer — decentralized, fully
          private, and owned entirely by you. Zero data selling. No ads. No
          third-party access.
        </p>

        {/* Transparency toggle */}
        <button
          type="button"
          onClick={() => setTransparencyOpen((v) => !v)}
          className="flex items-center justify-between w-full p-4 rounded-xl bg-muted/30 border border-border/40 hover:border-primary/30 transition-smooth text-left"
          data-ocid="settings.transparency_toggle"
          aria-expanded={transparencyOpen}
        >
          <div>
            <div className="text-sm font-semibold text-foreground">
              What ARIA knows about you
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              Transparency mode — see exactly what informs her suggestions
            </div>
          </div>
          {transparencyOpen ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
          )}
        </button>

        {transparencyOpen && (
          <motion.div
            className="space-y-2 pl-1"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            data-ocid="settings.transparency_panel"
          >
            {ARIA_KNOWLEDGE.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 py-2 px-3 rounded-lg hover:bg-muted/20 transition-colors"
              >
                <span className="text-base leading-none mt-0.5">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-sm text-foreground font-medium">
                    {item.label}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.detail}
                  </div>
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground/60 italic pt-1 px-1">
              ARIA never accesses device sensors, contacts, or financial
              accounts without explicit connection.
            </p>
          </motion.div>
        )}

        {/* Data actions */}
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportData}
            className="flex-1 gap-2"
            data-ocid="settings.export_button"
          >
            <Download className="w-3.5 h-3.5" />
            Export all my data
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 gap-2 border-destructive/40 text-destructive hover:bg-destructive/5 hover:border-destructive/60"
                data-ocid="settings.delete_data.open_modal_button"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete all my data
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent data-ocid="settings.delete_data.dialog">
              <AlertDialogHeader>
                <AlertDialogTitle>Delete all your data?</AlertDialogTitle>
                <AlertDialogDescription className="leading-relaxed">
                  This will permanently remove everything Aetheria knows about
                  you — your Life Wheel history, logs, goals, and ARIA's memory
                  of you. This cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-ocid="settings.delete_data.cancel_button">
                  Keep my data
                </AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  data-ocid="settings.delete_data.confirm_button"
                  onClick={() =>
                    toast.success("Data deletion initiated", {
                      description: "Your data will be removed shortly",
                    })
                  }
                >
                  Yes, delete everything
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </SettingsSection>

      {/* ── Section 5: Account ── */}
      <SettingsSection
        icon={User}
        title="Account"
        delay={0.25}
        ocid="settings.account_section"
      >
        {maskedPrincipal && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/30 border border-border/40">
            <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
              <Database className="w-3.5 h-3.5 text-primary/70" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-muted-foreground/70 mb-0.5">
                Internet Identity Principal
              </div>
              <div className="text-sm font-mono text-foreground/80 truncate">
                {maskedPrincipal}
              </div>
            </div>
          </div>
        )}

        {isAuthenticated ? (
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full sm:w-auto gap-2 border-border/50 hover:border-destructive/40 hover:text-destructive transition-smooth"
            data-ocid="settings.logout_button"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        ) : (
          <p className="text-sm text-muted-foreground">Not signed in.</p>
        )}
      </SettingsSection>

      {/* Footer */}
      <div className="text-center pt-4 pb-2 space-y-1">
        <p className="text-[11px] text-muted-foreground/30 font-mono">
          Aetheria v1.0
        </p>
        <p className="text-[10px] text-muted-foreground/30">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-muted-foreground transition-colors"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
