import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CommunicationStyle } from "../backend";
import type { LifeAreaId, OnboardingAnswers } from "../backend";
import { ARIAPresence } from "../components/aria/ARIAPresence";
import { useCompleteOnboarding } from "../hooks/useBackend";
import { cn } from "../lib/utils";
import { useAppStore } from "../store/useAppStore";
import { LIFE_AREAS } from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────

type StepId =
  | "welcome"
  | "q1"
  | "q2"
  | "q3"
  | "q4"
  | "q5"
  | "q6"
  | "q7"
  | "completing";

const STEP_ORDER: StepId[] = [
  "welcome",
  "q1",
  "q2",
  "q3",
  "q4",
  "q5",
  "q6",
  "q7",
  "completing",
];

interface Answers {
  mostImbalancedArea: string;
  thingsToStopForgetting: string;
  communicationStyle: CommunicationStyle;
  usesWearable: boolean | null;
  goodWeekDescription: string;
  oneThingToDelegate: string;
  mostNeglectedAreas: LifeAreaId[];
}

const COMM_STYLE_OPTIONS: {
  id: CommunicationStyle;
  label: string;
  icon: string;
  description: string;
}[] = [
  {
    id: CommunicationStyle.conversational,
    label: "Conversational",
    icon: "💬",
    description: "Warm, full sentences — like texting a close friend",
  },
  {
    id: CommunicationStyle.brief,
    label: "Brief",
    icon: "⚡",
    description: "Short, sharp — just the key point",
  },
  {
    id: CommunicationStyle.detailed,
    label: "Detailed",
    icon: "📋",
    description: "Full context and reasoning included",
  },
  {
    id: CommunicationStyle.minimal,
    label: "Minimal",
    icon: "🤫",
    description: "Only speaks when absolutely critical",
  },
];

// ─── Typing effect hook ───────────────────────────────────────────────────────

function useTypingEffect(
  text: string,
  speed = 24,
): { displayed: string; done: boolean } {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const frameRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    function tick() {
      i++;
      setDisplayed(text.slice(0, i));
      if (i < text.length) {
        frameRef.current = setTimeout(tick, speed);
      } else {
        setDone(true);
      }
    }
    frameRef.current = setTimeout(tick, speed);
    return () => {
      if (frameRef.current) clearTimeout(frameRef.current);
    };
  }, [text, speed]);

  return { displayed, done };
}

// ─── Progress dots ────────────────────────────────────────────────────────────

function StepDots({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-2.5" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => i).map((i) => (
        <motion.div
          key={`dot-${i}`}
          className={cn(
            "rounded-full transition-colors duration-500",
            i < current
              ? "bg-primary/60"
              : i === current
                ? "bg-primary"
                : "bg-muted-foreground/25",
          )}
          animate={{
            width: i === current ? 12 : 8,
            height: i === current ? 12 : 8,
            scale: i === current ? 1.15 : 1,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
        />
      ))}
    </div>
  );
}

// ─── ARIA message with typing cursor ─────────────────────────────────────────

function ARIAMessage({
  text,
  instant,
  onDone,
}: {
  text: string;
  instant?: boolean;
  onDone?: () => void;
}) {
  const { displayed, done } = useTypingEffect(instant ? "" : text, 22);
  const shownText = instant ? text : displayed;

  useEffect(() => {
    if ((instant || done) && onDone) onDone();
  }, [done, instant, onDone]);

  return (
    <p className="text-lg md:text-xl font-body leading-relaxed text-foreground/90">
      {shownText}
      {!instant && !done && (
        <motion.span
          className="inline-block w-0.5 h-5 bg-primary align-middle ml-0.5"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.65, repeat: Number.POSITIVE_INFINITY }}
        />
      )}
    </p>
  );
}

// ─── Back button ──────────────────────────────────────────────────────────────

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg px-1 py-0.5"
      data-ocid="onboarding.back_button"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 19l-7-7 7-7"
        />
      </svg>
      Back
    </button>
  );
}

// ─── Continue button ──────────────────────────────────────────────────────────

function ContinueButton({
  onClick,
  disabled,
  label = "Continue",
  dataOcid,
}: {
  onClick: () => void;
  disabled?: boolean;
  label?: string;
  dataOcid: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.02 } : undefined}
      whileTap={!disabled ? { scale: 0.97 } : undefined}
      className={cn(
        "self-start rounded-2xl px-8 py-3.5 text-base font-display font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        disabled
          ? "bg-muted text-muted-foreground cursor-not-allowed"
          : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95",
      )}
      data-ocid={dataOcid}
    >
      {label}
    </motion.button>
  );
}

// ─── Life area selection card ─────────────────────────────────────────────────

function LifeAreaCard({
  area,
  selected,
  onClick,
  showCheck,
}: {
  area: (typeof LIFE_AREAS)[0];
  selected: boolean;
  onClick: () => void;
  showCheck?: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "relative flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        selected
          ? "border-primary bg-primary/10 shadow-[0_0_18px_oklch(0.6_0.18_265/0.22)]"
          : "border-border/40 bg-card/40 hover:border-border/80",
      )}
      aria-pressed={selected}
      data-ocid={`onboarding.life_area.${area.id}`}
    >
      <span className="text-xl shrink-0">{area.emoji}</span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-display font-medium text-foreground truncate">
          {area.label}
        </div>
        <div className="text-[11px] text-muted-foreground capitalize">
          {area.layer === "inner"
            ? "Inner World"
            : area.layer === "relationship"
              ? "Relationship World"
              : "External World"}
        </div>
      </div>
      {showCheck && selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 24 }}
          className="shrink-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center"
        >
          <svg
            className="w-3 h-3 text-primary-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
}

// ─── Shared question bubble ───────────────────────────────────────────────────

function QuestionBubble({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-3xl border border-border/40 bg-card/60 backdrop-blur-sm px-6 py-6"
      style={{ boxShadow: "0 8px 40px oklch(0.6 0.18 265 / 0.08)" }}
    >
      {children}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function Onboarding() {
  const navigate = useNavigate();
  const setOnboardingComplete = useAppStore((s) => s.setOnboardingComplete);
  const { mutateAsync: completeOnboarding, isPending } =
    useCompleteOnboarding();

  const [step, setStep] = useState<StepId>("welcome");
  const [direction, setDirection] = useState(1);
  const [welcomeDone, setWelcomeDone] = useState(false);

  const [answers, setAnswers] = useState<Answers>({
    mostImbalancedArea: "",
    thingsToStopForgetting: "",
    communicationStyle: CommunicationStyle.conversational,
    usesWearable: null,
    goodWeekDescription: "",
    oneThingToDelegate: "",
    mostNeglectedAreas: [],
  });

  const currentIndex = STEP_ORDER.indexOf(step);
  const questionDotIndex = currentIndex - 1; // 0..6 for q1..q7

  function goTo(next: StepId) {
    setDirection(1);
    setStep(next);
  }

  function goBack() {
    const prev = STEP_ORDER[currentIndex - 1];
    if (prev) {
      setDirection(-1);
      setStep(prev);
    }
  }

  const handleFinish = useCallback(async () => {
    const payload: OnboardingAnswers = {
      mostImbalancedArea: answers.mostImbalancedArea,
      thingsToStopForgetting: answers.thingsToStopForgetting,
      communicationStyle: answers.communicationStyle,
      usesWearable: answers.usesWearable ?? false,
      goodWeekDescription: answers.goodWeekDescription,
      oneThingToDelegate: answers.oneThingToDelegate,
      mostNeglectedAreas: answers.mostNeglectedAreas,
    };
    try {
      await completeOnboarding(payload);
    } catch {
      // best-effort, proceed regardless
    }
    setOnboardingComplete(true);
    navigate({ to: "/dashboard" });
  }, [answers, completeOnboarding, navigate, setOnboardingComplete]);

  useEffect(() => {
    if (step === "completing") {
      const t = setTimeout(() => handleFinish(), 3400);
      return () => clearTimeout(t);
    }
  }, [step, handleFinish]);

  // Build personalized completion message
  const area = LIFE_AREAS.find((a) => a.id === answers.mostImbalancedArea);
  const completionMsg = area
    ? `I've got everything I need. I can see ${area.emoji} ${area.label} is weighing on you — I'll keep that front of mind. Let's build something that actually works for you.`
    : "I've got everything I need to get started with you. Let's build something that actually works for your life.";

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 64 : -64, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -64 : 64, opacity: 0 }),
  };
  const spring = { type: "spring" as const, stiffness: 340, damping: 32 };

  return (
    <div
      className="min-h-screen bg-background flex flex-col items-center overflow-x-hidden"
      data-ocid="onboarding.page"
    >
      {/* Ambient radial glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% -5%, oklch(0.6 0.18 265 / 0.09) 0%, transparent 68%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col min-h-screen px-5 pb-12 pt-10">
        {/* ARIA — always present at top */}
        <motion.div
          className="flex flex-col items-center mb-10"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <ARIAPresence mood="calm" size="lg" showLabel />
        </motion.div>

        {/* Step content */}
        <div className="flex-1 flex flex-col">
          <AnimatePresence mode="wait" custom={direction}>
            {/* ── WELCOME ── */}
            {step === "welcome" && (
              <motion.div
                key="welcome"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col gap-8"
                data-ocid="onboarding.welcome"
              >
                <QuestionBubble>
                  <ARIAMessage
                    text="Hi. I'm ARIA. Before I show you anything, I want to understand you a little. Is that okay?"
                    onDone={() => setWelcomeDone(true)}
                  />
                </QuestionBubble>

                <AnimatePresence>
                  {welcomeDone && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45 }}
                    >
                      <ContinueButton
                        onClick={() => goTo("q1")}
                        label="Yes, let's go"
                        dataOcid="onboarding.start_button"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* ── Q1 — Most out of balance ── */}
            {step === "q1" && (
              <motion.div
                key="q1"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col gap-6"
                data-ocid="onboarding.q1"
              >
                <BackButton onClick={goBack} />
                <QuestionBubble>
                  <ARIAMessage
                    instant
                    text="Which area of your life feels most out of balance right now?"
                  />
                </QuestionBubble>
                <div className="grid grid-cols-2 gap-2.5">
                  {LIFE_AREAS.map((a) => (
                    <LifeAreaCard
                      key={a.id}
                      area={a}
                      selected={answers.mostImbalancedArea === a.id}
                      onClick={() =>
                        setAnswers((p) => ({ ...p, mostImbalancedArea: a.id }))
                      }
                    />
                  ))}
                </div>
                <ContinueButton
                  onClick={() => goTo("q2")}
                  disabled={!answers.mostImbalancedArea}
                  dataOcid="onboarding.q1.next_button"
                />
              </motion.div>
            )}

            {/* ── Q2 — Stop forgetting ── */}
            {step === "q2" && (
              <motion.div
                key="q2"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col gap-6"
                data-ocid="onboarding.q2"
              >
                <BackButton onClick={goBack} />
                <QuestionBubble>
                  <ARIAMessage
                    instant
                    text="What's one thing you most want to stop forgetting or losing track of?"
                  />
                </QuestionBubble>
                <input
                  type="text"
                  value={answers.thingsToStopForgetting}
                  onChange={(e) =>
                    setAnswers((p) => ({
                      ...p,
                      thingsToStopForgetting: e.target.value,
                    }))
                  }
                  placeholder="e.g. calling my parents, drinking water, taking breaks…"
                  className="w-full rounded-2xl border border-border/60 bg-card/50 px-5 py-4 text-base font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  data-ocid="onboarding.q2.input"
                  // biome-ignore lint/a11y/noAutofocus: intentional for onboarding flow UX
                  autoFocus
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" &&
                      answers.thingsToStopForgetting.trim()
                    )
                      goTo("q3");
                  }}
                />
                <ContinueButton
                  onClick={() => goTo("q3")}
                  disabled={!answers.thingsToStopForgetting.trim()}
                  dataOcid="onboarding.q2.next_button"
                />
              </motion.div>
            )}

            {/* ── Q3 — Communication style ── */}
            {step === "q3" && (
              <motion.div
                key="q3"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col gap-6"
                data-ocid="onboarding.q3"
              >
                <BackButton onClick={goBack} />
                <QuestionBubble>
                  <ARIAMessage
                    instant
                    text="How do you like to be spoken to? I'll match your rhythm."
                  />
                </QuestionBubble>
                <div className="flex flex-col gap-2.5">
                  {COMM_STYLE_OPTIONS.map((opt) => (
                    <motion.button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setAnswers((p) => ({
                          ...p,
                          communicationStyle: opt.id,
                        }))
                      }
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        "flex items-start gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        answers.communicationStyle === opt.id
                          ? "border-primary bg-primary/10 shadow-[0_0_18px_oklch(0.6_0.18_265/0.18)]"
                          : "border-border/40 bg-card/40 hover:border-border/80",
                      )}
                      aria-pressed={answers.communicationStyle === opt.id}
                      data-ocid={`onboarding.q3.style.${opt.id}`}
                    >
                      <span className="text-2xl shrink-0 mt-0.5">
                        {opt.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-display font-semibold text-foreground">
                          {opt.label}
                        </div>
                        <div className="text-sm text-muted-foreground mt-0.5">
                          {opt.description}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
                <ContinueButton
                  onClick={() => goTo("q4")}
                  dataOcid="onboarding.q3.next_button"
                />
              </motion.div>
            )}

            {/* ── Q4 — Wearable ── */}
            {step === "q4" && (
              <motion.div
                key="q4"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col gap-6"
                data-ocid="onboarding.q4"
              >
                <BackButton onClick={goBack} />
                <QuestionBubble>
                  <ARIAMessage
                    instant
                    text="Do you use a wearable device? Something like an Apple Watch, Oura ring, or fitness tracker."
                  />
                </QuestionBubble>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      value: true,
                      icon: "⌚",
                      label: "Yes, I do",
                      detail: "Apple Watch · Oura · Whoop · Garmin",
                    },
                    {
                      value: false,
                      icon: "🚶",
                      label: "No wearable",
                      detail: "I'll check in manually",
                    },
                  ].map((opt) => (
                    <motion.button
                      key={String(opt.value)}
                      type="button"
                      onClick={() =>
                        setAnswers((p) => ({ ...p, usesWearable: opt.value }))
                      }
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className={cn(
                        "flex flex-col items-center gap-3 rounded-2xl border px-4 py-8 text-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        answers.usesWearable === opt.value
                          ? "border-primary bg-primary/10 shadow-[0_0_18px_oklch(0.6_0.18_265/0.2)]"
                          : "border-border/40 bg-card/40 hover:border-border/80",
                      )}
                      aria-pressed={answers.usesWearable === opt.value}
                      data-ocid={`onboarding.q4.wearable.${opt.value ? "yes" : "no"}`}
                    >
                      <span className="text-3xl">{opt.icon}</span>
                      <span className="font-display font-semibold text-sm text-foreground">
                        {opt.label}
                      </span>
                      <span className="text-[11px] text-muted-foreground leading-relaxed">
                        {opt.detail}
                      </span>
                    </motion.button>
                  ))}
                </div>
                <ContinueButton
                  onClick={() => goTo("q5")}
                  disabled={answers.usesWearable === null}
                  dataOcid="onboarding.q4.next_button"
                />
              </motion.div>
            )}

            {/* ── Q5 — Good week ── */}
            {step === "q5" && (
              <motion.div
                key="q5"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col gap-6"
                data-ocid="onboarding.q5"
              >
                <BackButton onClick={goBack} />
                <QuestionBubble>
                  <ARIAMessage
                    instant
                    text="Paint me a picture. What does a genuinely good week look like for you?"
                  />
                </QuestionBubble>
                <textarea
                  value={answers.goodWeekDescription}
                  onChange={(e) =>
                    setAnswers((p) => ({
                      ...p,
                      goodWeekDescription: e.target.value,
                    }))
                  }
                  placeholder="I feel energised, I've moved my body, I've connected with someone I love, I made progress on something that matters…"
                  rows={5}
                  className="w-full rounded-2xl border border-border/60 bg-card/50 px-5 py-4 text-base font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  data-ocid="onboarding.q5.textarea"
                  // biome-ignore lint/a11y/noAutofocus: intentional for onboarding flow UX
                  autoFocus
                />
                <ContinueButton
                  onClick={() => goTo("q6")}
                  disabled={!answers.goodWeekDescription.trim()}
                  dataOcid="onboarding.q5.next_button"
                />
              </motion.div>
            )}

            {/* ── Q6 — Delegate ── */}
            {step === "q6" && (
              <motion.div
                key="q6"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col gap-6"
                data-ocid="onboarding.q6"
              >
                <BackButton onClick={goBack} />
                <QuestionBubble>
                  <ARIAMessage
                    instant
                    text="If there was one thing you could hand off to someone who'd just handle it — what would it be?"
                  />
                </QuestionBubble>
                <input
                  type="text"
                  value={answers.oneThingToDelegate}
                  onChange={(e) =>
                    setAnswers((p) => ({
                      ...p,
                      oneThingToDelegate: e.target.value,
                    }))
                  }
                  placeholder="e.g. keeping track of bills, scheduling appointments…"
                  className="w-full rounded-2xl border border-border/60 bg-card/50 px-5 py-4 text-base font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  data-ocid="onboarding.q6.input"
                  // biome-ignore lint/a11y/noAutofocus: intentional for onboarding flow UX
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && answers.oneThingToDelegate.trim())
                      goTo("q7");
                  }}
                />
                <ContinueButton
                  onClick={() => goTo("q7")}
                  disabled={!answers.oneThingToDelegate.trim()}
                  dataOcid="onboarding.q6.next_button"
                />
              </motion.div>
            )}

            {/* ── Q7 — Three neglected areas ── */}
            {step === "q7" && (
              <motion.div
                key="q7"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col gap-6"
                data-ocid="onboarding.q7"
              >
                <BackButton onClick={goBack} />
                <QuestionBubble>
                  <ARIAMessage
                    instant
                    text="Last one. Of the 12 areas of life — which three feel most neglected right now?"
                  />
                  <p className="text-sm text-muted-foreground mt-2.5">
                    Choose exactly 3
                    {answers.mostNeglectedAreas.length > 0 && (
                      <span className="ml-2 text-primary font-semibold">
                        {answers.mostNeglectedAreas.length}/3 selected
                      </span>
                    )}
                  </p>
                </QuestionBubble>

                <div className="grid grid-cols-2 gap-2.5">
                  {LIFE_AREAS.map((a) => {
                    const selected = answers.mostNeglectedAreas.includes(a.id);
                    const maxed =
                      answers.mostNeglectedAreas.length >= 3 && !selected;
                    return (
                      <motion.div
                        key={a.id}
                        animate={{ opacity: maxed ? 0.45 : 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <LifeAreaCard
                          area={a}
                          selected={selected}
                          showCheck
                          onClick={() => {
                            if (maxed) return;
                            setAnswers((p) => ({
                              ...p,
                              mostNeglectedAreas: selected
                                ? p.mostNeglectedAreas.filter(
                                    (id) => id !== a.id,
                                  )
                                : [...p.mostNeglectedAreas, a.id],
                            }));
                          }}
                        />
                      </motion.div>
                    );
                  })}
                </div>

                <ContinueButton
                  onClick={() => goTo("completing")}
                  disabled={answers.mostNeglectedAreas.length !== 3}
                  label="That's everything"
                  dataOcid="onboarding.q7.next_button"
                />
              </motion.div>
            )}

            {/* ── COMPLETING ── */}
            {step === "completing" && (
              <motion.div
                key="completing"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring}
                className="flex flex-col items-center gap-8 text-center py-4"
                data-ocid="onboarding.completing"
              >
                <QuestionBubble>
                  <ARIAMessage text={completionMsg} />
                </QuestionBubble>

                <motion.div
                  className="flex items-center gap-2.5 text-sm text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6, duration: 0.6 }}
                  data-ocid="onboarding.loading_state"
                >
                  <motion.div
                    className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent shrink-0"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 0.85,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                  />
                  <span>
                    {isPending
                      ? "Setting up your space…"
                      : "Taking you to your dashboard…"}
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress dots — only during questions */}
        {step !== "welcome" && step !== "completing" && (
          <motion.div
            className="flex justify-center pt-10 pb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.4 }}
          >
            <StepDots current={questionDotIndex} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
