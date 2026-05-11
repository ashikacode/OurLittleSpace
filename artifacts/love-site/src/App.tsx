import React, { useState, useCallback, createContext, useContext, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";

import photo1 from "@assets/image_1778512778050.png";
import photo2 from "@assets/image_1778512804201.png";
import photo3 from "@assets/image_1778512824989.png";
import photo4 from "@assets/image_1778512840788.png";
import photo5 from "@assets/image_1778512855269.png";
import photo6 from "@assets/image_1778512905834.png";
import photo7 from "@assets/image_1778512916982.png";
import photo8 from "@assets/image_1778512937950.png";

const HandwrittenFont = { fontFamily: "'Caveat', cursive" };

/* ---------- SVG doodles ---------- */

const DoodleHeart = ({ size = 32, opacity = 0.35, color = "currentColor" }: { size?: number; opacity?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ opacity }}>
    <path d="M16 27 C16 27 4 19 4 11.5 C4 8 6.5 5 10 5 C12.5 5 14.5 6.5 16 8.5 C17.5 6.5 19.5 5 22 5 C25.5 5 28 8 28 11.5 C28 19 16 27 16 27Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const DoodleStar = ({ size = 28, opacity = 0.3 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" style={{ opacity }}>
    <path d="M14 3 L15.5 11 L23 9 L17 15 L22 22 L14 18 L6 22 L11 15 L5 9 L12.5 11 Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DoodleFlower = ({ size = 44, opacity = 0.28 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none" style={{ opacity }}>
    <circle cx="22" cy="22" r="4" stroke="currentColor" strokeWidth="1.3" />
    <ellipse cx="22" cy="10" rx="3.5" ry="6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <ellipse cx="22" cy="34" rx="3.5" ry="6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <ellipse cx="10" cy="22" rx="6" ry="3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <ellipse cx="34" cy="22" rx="6" ry="3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <ellipse cx="13.5" cy="13.5" rx="3.5" ry="6" transform="rotate(-45 13.5 13.5)" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <ellipse cx="30.5" cy="30.5" rx="3.5" ry="6" transform="rotate(-45 30.5 30.5)" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <ellipse cx="30.5" cy="13.5" rx="3.5" ry="6" transform="rotate(45 30.5 13.5)" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <ellipse cx="13.5" cy="30.5" rx="3.5" ry="6" transform="rotate(45 13.5 30.5)" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const DoodleLeaf = ({ size = 36, opacity = 0.28 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ opacity }}>
    <path d="M18 32 C18 32 6 24 8 12 C10 4 20 3 26 8 C32 13 30 25 18 32Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 32 C18 32 18 16 22 8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M18 22 C18 22 14 18 10 16" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <path d="M18 18 C18 18 22 14 25 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const DoodleSprig = ({ size = 40, opacity = 0.3 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" style={{ opacity }}>
    <path d="M20 36 C20 36 20 10 20 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M20 28 C20 28 13 22 10 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M20 22 C20 22 27 16 30 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M20 16 C20 16 14 11 12 8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M10 18 C10 18 7 14 9 10 C11 8 15 10 14 14 C13 16 10 18 10 18Z" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M30 12 C30 12 33 8 31 5 C29 3 25 5 26 9 C27 11 30 12 30 12Z" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M12 8 C12 8 9 5 11 2 C13 1 16 3 15 7 C14.5 8.5 12 8 12 8Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const DoodleWave = ({ width = 120, opacity = 0.25 }: { width?: number; opacity?: number }) => (
  <svg width={width} height={16} viewBox={`0 0 ${width} 16`} fill="none" style={{ opacity }}>
    <path d={`M4 8 Q${width * 0.15} 2 ${width * 0.25} 8 Q${width * 0.35} 14 ${width * 0.5} 8 Q${width * 0.65} 2 ${width * 0.75} 8 Q${width * 0.85} 14 ${width - 4} 8`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

const DoodleUnderline = ({ width = 100, opacity = 0.35 }: { width?: number; opacity?: number }) => (
  <svg width={width} height={10} viewBox={`0 0 ${width} 10`} fill="none" style={{ opacity }}>
    <path d={`M2 5 Q${width * 0.25} 2 ${width * 0.5} 5 Q${width * 0.75} 8 ${width - 2} 5`} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

const DoodleSmallHeart = ({ size = 18, opacity = 0.5 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" style={{ opacity }}>
    <path d="M9 15 C9 15 2 10 2 6 C2 3.5 3.8 2 6 2 C7.5 2 8.5 2.8 9 4 C9.5 2.8 10.5 2 12 2 C14.2 2 16 3.5 16 6 C16 10 9 15 9 15Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/* ================================================================
   GAME SYSTEM
   ================================================================ */

const TOTAL_COLLECTIBLES = 8;

const LEVEL_CONFIG = [
  { minXp: 0,   name: "Smitten" },
  { minXp: 30,  name: "Head Over Heels" },
  { minXp: 65,  name: "Hopelessly in Love" },
  { minXp: 110, name: "Forever & Always 💚" },
];

const ACHIEVEMENT_CONFIG = [
  { id: "arrived",   emoji: "💌", title: "You showed up!",        desc: "Welcome to our tiny world" },
  { id: "meter",     emoji: "🎯", title: "Miss-o-meter checked",  desc: "How much do I miss you?" },
  { id: "notes",     emoji: "📝", title: "Love note found",       desc: "You opened a reason ♡" },
  { id: "gallery",   emoji: "📸", title: "Memory keeper",         desc: "Visited our photo album" },
  { id: "plans",     emoji: "🗺️", title: "Future explorer",       desc: "Saw what's ahead for us" },
  { id: "game",      emoji: "🎮", title: "Gamer heart",           desc: "Played our little game!" },
  { id: "collector", emoji: "💎", title: "Heart collector!",      desc: "Found all hidden hearts!" },
  { id: "ending",    emoji: "🌟", title: "Journey complete",      desc: "You reached the end ♡" },
];

interface GameCtx {
  xp: number;
  collected: Set<number>;
  achievements: Set<string>;
  collectHeart: (id: number) => void;
  unlockAchievement: (id: string) => void;
  addXP: (n: number) => void;
}
const GameContext = createContext<GameCtx>({
  xp: 0, collected: new Set(), achievements: new Set(),
  collectHeart: () => {}, unlockAchievement: () => {}, addXP: () => {},
});

const getLevel = (xp: number) => {
  let idx = 0;
  for (let i = 0; i < LEVEL_CONFIG.length; i++) {
    if (xp >= LEVEL_CONFIG[i].minXp) idx = i;
  }
  return { ...LEVEL_CONFIG[idx], idx, nextXp: LEVEL_CONFIG[idx + 1]?.minXp ?? null };
};

/* ─── Game HUD ─── */
const GameHUD = () => {
  const { xp, collected, achievements } = useContext(GameContext);
  const level = getLevel(xp);
  const prevXp = LEVEL_CONFIG[level.idx].minXp;
  const nextXp = level.nextXp ?? prevXp + 50;
  const progress = Math.min(100, ((xp - prevXp) / (nextXp - prevXp)) * 100);
  const [open, setOpen] = useState(true);

  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 3, duration: 0.7, ease: "easeOut" }}
      className="fixed top-3 right-3 z-50 select-none"
    >
      <motion.div
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="cursor-pointer rounded-2xl overflow-hidden"
        style={{
          background: "rgba(246,255,248,0.9)",
          backdropFilter: "blur(12px)",
          border: "1.5px solid rgba(107,144,128,0.3)",
          boxShadow: "0 4px 24px -6px rgba(107,144,128,0.28)",
          minWidth: 168,
        }}
      >
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <span style={{ ...HandwrittenFont, fontSize: "1rem" }} className="text-foreground/80">
            💚 {level.name}
          </span>
          <span style={{ fontFamily: "monospace", fontSize: "0.62rem" }} className="text-foreground/35">
            {open ? "▲" : "▼"}
          </span>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <div className="px-3 pb-3 space-y-2">
                <div>
                  <div className="flex justify-between mb-1">
                    <span style={{ fontFamily: "monospace", fontSize: "0.58rem" }} className="text-foreground/40">XP</span>
                    <span style={{ fontFamily: "monospace", fontSize: "0.58rem" }} className="text-foreground/40">{xp}{level.nextXp ? `/${level.nextXp}` : ""}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full" style={{ background: "rgba(107,144,128,0.18)" }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "linear-gradient(90deg, #6b9080, #a4c3b2)" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>
                <div className="flex justify-between">
                  <span style={{ fontFamily: "monospace", fontSize: "0.58rem" }} className="text-foreground/45">💎 hearts</span>
                  <span style={{ fontFamily: "monospace", fontSize: "0.62rem", fontWeight: 600 }} className="text-foreground/65">{collected.size}/{TOTAL_COLLECTIBLES}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ fontFamily: "monospace", fontSize: "0.58rem" }} className="text-foreground/45">🏅 badges</span>
                  <span style={{ fontFamily: "monospace", fontSize: "0.62rem", fontWeight: 600 }} className="text-foreground/65">{achievements.size}/{ACHIEVEMENT_CONFIG.length}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

/* ─── Collectible heart ─── */
const CollectibleHeart = ({ id, style }: { id: number; style: React.CSSProperties }) => {
  const { collectHeart } = useContext(GameContext);
  const [gone, setGone] = useState(false);
  if (gone) return null;
  return (
    <motion.button
      className="absolute cursor-pointer pointer-events-auto text-foreground z-30"
      style={{ ...style, background: "none", border: "none", padding: 4 }}
      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.7 }}
      whileTap={{ scale: 0.6 }}
      onClick={() => { setGone(true); collectHeart(id); }}
      title="✨ You found a hidden heart!"
    >
      <DoodleSmallHeart size={26} opacity={0.9} />
    </motion.button>
  );
};

/* ─── Heart catch mini-game ─── */
interface FallingHeart { id: number; x: number }
const SCORE_MSGS = [
  { min: 0,  max: 4,  msg: "You tried! 💚",         sub: "that's still love" },
  { min: 5,  max: 9,  msg: "Not bad! 🌟",            sub: "my little heart-catcher" },
  { min: 10, max: 14, msg: "Pretty good! 💪",        sub: "you've got quick hands" },
  { min: 15, max: 999,msg: "You're incredible! 🏆",  sub: "just like always" },
];

const HeartCatchGame = () => {
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const { addXP, unlockAchievement } = useContext(GameContext);
  const nextId = useRef(0);

  const start = () => { setPhase("playing"); setScore(0); setTimeLeft(20); setHearts([]); };

  useEffect(() => {
    if (phase !== "playing") return;
    const t = setInterval(() => {
      setHearts(h => [...h, { id: nextId.current++, x: Math.random() * 76 + 4 }]);
    }, 750);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "playing") return;
    const t = setInterval(() => {
      setTimeLeft(s => {
        if (s <= 1) { setPhase("done"); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "done") { addXP(score); unlockAchievement("game"); }
  }, [phase]);

  const catchHeart = (id: number) => {
    setHearts(h => h.filter(heart => heart.id !== id));
    setScore(s => s + 1);
  };

  const result = SCORE_MSGS.find(m => score >= m.min && score <= m.max)!;

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="text-center space-y-1">
        <p style={{ ...HandwrittenFont, fontSize: "1.05rem" }} className="text-foreground/40">a little game, just for you</p>
        <h3 className="font-serif text-2xl md:text-3xl text-foreground/85">Catch the Hearts</h3>
        <p style={{ ...HandwrittenFont, fontSize: "1rem" }} className="text-foreground/50">tap them before they fall — 20 seconds!</p>
      </div>

      {phase === "idle" && (
        <motion.button onClick={start} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}
          className="px-8 py-3 rounded-full cursor-pointer"
          style={{ background: "rgba(164,195,178,0.4)", border: "1.5px solid rgba(107,144,128,0.35)" }}
        >
          <span style={{ ...HandwrittenFont, fontSize: "1.4rem" }}>play ♡</span>
        </motion.button>
      )}

      {phase === "playing" && (
        <div className="w-full max-w-md">
          <div className="flex justify-between items-center mb-3 px-1">
            <span style={{ fontFamily: "monospace", fontSize: "0.78rem" }} className="text-foreground/60">❤️ caught: {score}</span>
            <span style={{ fontFamily: "monospace", fontSize: "0.78rem" }} className={`font-bold ${timeLeft <= 5 ? "text-rose-400" : "text-foreground/60"}`}>⏱ {timeLeft}s</span>
          </div>
          <div className="relative w-full overflow-hidden rounded-2xl" style={{ height: 280, background: "rgba(204,227,222,0.22)", border: "1.5px dashed rgba(107,144,128,0.3)" }}>
            <AnimatePresence>
              {hearts.map(heart => (
                <motion.button key={heart.id}
                  className="absolute cursor-pointer text-foreground"
                  style={{ left: `${heart.x}%`, top: -24, background: "none", border: "none", padding: 4, zIndex: 10 }}
                  initial={{ y: 0 }} animate={{ y: 320 }} transition={{ duration: 3.8, ease: "linear" }}
                  exit={{ scale: 2.2, opacity: 0, transition: { duration: 0.22 } }}
                  onClick={() => catchHeart(heart.id)}
                >
                  <DoodleSmallHeart size={32} opacity={0.85} />
                </motion.button>
              ))}
            </AnimatePresence>
            <p style={{ ...HandwrittenFont, fontSize: "1.1rem" }} className="absolute inset-0 flex items-center justify-center text-foreground/12 pointer-events-none">tap the hearts!</p>
          </div>
        </div>
      )}

      {phase === "done" && result && (
        <motion.div initial={{ opacity: 0, scale: 0.85, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative flex flex-col items-center gap-2 px-10 py-8 rounded-sm text-center"
          style={{ background: "#f6fff8", border: "1px solid rgba(107,144,128,0.25)", boxShadow: "0 4px 20px -6px rgba(30,60,50,0.12)", minWidth: 220 }}
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-5 rounded-sm opacity-50" style={{ background: "rgba(164,195,178,0.6)" }} />
          <p style={{ fontFamily: "monospace", fontSize: "2.6rem" }} className="text-foreground font-bold leading-none">{score}</p>
          <p style={{ ...HandwrittenFont, fontSize: "1.5rem" }} className="text-foreground/85">{result.msg}</p>
          <p style={{ ...HandwrittenFont, fontSize: "0.95rem" }} className="text-foreground/45 italic">{result.sub}</p>
          <p style={{ fontFamily: "monospace", fontSize: "0.65rem" }} className="text-foreground/30">+{score} xp earned</p>
          <motion.button onClick={start} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            className="mt-2 px-6 py-2 rounded-full cursor-pointer"
            style={{ background: "rgba(164,195,178,0.35)", border: "1px solid rgba(107,144,128,0.3)" }}
          >
            <span style={{ ...HandwrittenFont, fontSize: "1rem" }}>play again?</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

/* ---------- Sketch illustrations (hand-drawn SVG) ---------- */

const SketchCoupleRunning = ({ size = 120, opacity = 0.22 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 120 72" fill="none" style={{ opacity }} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {/* Left figure running right */}
    <circle cx="22" cy="12" r="6" strokeWidth="1.4" />
    {/* body leaning forward */}
    <path d="M22 18 C21 24 20 30 22 36" strokeWidth="1.4" />
    {/* arms reaching forward */}
    <path d="M21 22 C26 20 32 19 36 20" strokeWidth="1.3" />
    {/* back arm */}
    <path d="M22 23 C17 25 14 28 13 31" strokeWidth="1.2" />
    {/* legs mid-stride */}
    <path d="M22 36 C25 42 28 48 30 54" strokeWidth="1.4" />
    <path d="M22 36 C18 41 17 47 20 53" strokeWidth="1.4" />
    {/* feet */}
    <path d="M30 54 C32 55 35 55 36 54" strokeWidth="1.2" />
    <path d="M20 53 C18 55 16 56 15 55" strokeWidth="1.2" />

    {/* Right figure running left */}
    <circle cx="98" cy="12" r="6" strokeWidth="1.4" />
    {/* body leaning forward (mirrored) */}
    <path d="M98 18 C99 24 100 30 98 36" strokeWidth="1.4" />
    {/* arms reaching left */}
    <path d="M99 22 C94 20 88 19 84 20" strokeWidth="1.3" />
    {/* back arm */}
    <path d="M98 23 C103 25 106 28 107 31" strokeWidth="1.2" />
    {/* legs */}
    <path d="M98 36 C95 42 92 48 90 54" strokeWidth="1.4" />
    <path d="M98 36 C102 41 103 47 100 53" strokeWidth="1.4" />
    {/* feet */}
    <path d="M90 54 C88 55 85 55 84 54" strokeWidth="1.2" />
    <path d="M100 53 C102 55 104 56 105 55" strokeWidth="1.2" />

    {/* little hearts between them */}
    <path d="M60 28 C60 28 56 24 56 21.5 C56 20 57.2 19 58.5 19 C59.3 19 59.8 19.5 60 20 C60.2 19.5 60.7 19 61.5 19 C62.8 19 64 20 64 21.5 C64 24 60 28 60 28Z" strokeWidth="1.1" />
    <path d="M60 38 C60 38 57.5 35 57.5 33 C57.5 31.8 58.3 31 59.3 31 C59.8 31 60.2 31.4 60.5 31.8 C60.8 31.4 61.2 31 61.7 31 C62.7 31 63.5 31.8 63.5 33 C63.5 35 60 38 60 38Z" strokeWidth="1" />
  </svg>
);

const SketchCoupleHug = ({ size = 100, opacity = 0.22 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size * 1.1} viewBox="0 0 80 88" fill="none" style={{ opacity }} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {/* Taller figure (left) */}
    <circle cx="30" cy="12" r="8" strokeWidth="1.5" />
    {/* hair squiggles on top */}
    <path d="M24 6 C25 3 27 2 30 2 C33 2 35 3 36 6" strokeWidth="1.3" />
    {/* body */}
    <path d="M30 20 C29 30 28 42 30 54" strokeWidth="1.5" />
    {/* arm wrapping around smaller figure */}
    <path d="M30 28 C38 26 46 28 50 34 C52 38 50 44 48 46" strokeWidth="1.4" />
    {/* other arm down */}
    <path d="M30 30 C24 33 20 38 20 44" strokeWidth="1.3" />
    {/* legs */}
    <path d="M30 54 C27 64 26 72 28 80" strokeWidth="1.4" />
    <path d="M30 54 C33 63 34 71 32 79" strokeWidth="1.4" />

    {/* Smaller figure (right, leaning in) */}
    <circle cx="52" cy="30" r="6" strokeWidth="1.4" />
    {/* hair */}
    <path d="M47 26 C48 23 50 22 52 22 C55 22 57 24 58 27" strokeWidth="1.2" />
    {/* blushy cheek */}
    <path d="M56 33 C57 33 58 33 58 33" strokeWidth="1.8" />
    {/* body leaning left */}
    <path d="M52 36 C51 44 50 52 52 60" strokeWidth="1.4" />
    {/* arm around taller figure */}
    <path d="M51 40 C44 38 36 38 32 40" strokeWidth="1.3" />
    {/* other arm */}
    <path d="M53 42 C57 46 60 50 58 55" strokeWidth="1.2" />
    {/* legs */}
    <path d="M52 60 C50 68 49 75 51 82" strokeWidth="1.3" />
    <path d="M52 60 C54 68 55 74 53 81" strokeWidth="1.3" />

    {/* tiny heart above */}
    <path d="M41 8 C41 8 38 5 38 3 C38 1.5 39.2 1 40.2 1 C40.8 1 41.2 1.5 41.5 2 C41.8 1.5 42.2 1 42.8 1 C43.8 1 45 1.5 45 3 C45 5 41.5 8 41.5 8Z" strokeWidth="1.1" />
  </svg>
);

const SketchHeartPair = ({ size = 90, opacity = 0.2 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 90 80" fill="none" style={{ opacity }} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {/* Left heart character */}
    <path d="M28 38 C28 38 10 26 10 15 C10 9 14 5 19 5 C22 5 25 7 28 11 C31 7 34 5 37 5 C42 5 46 9 46 15 C46 26 28 38 28 38Z" strokeWidth="1.6" />
    {/* left heart face - eyes */}
    <path d="M22 18 C22 17 23 16.5 23 17.5" strokeWidth="1.2" />
    <path d="M26 17 C26 16 27 15.5 27 16.5" strokeWidth="1.2" />
    {/* smile */}
    <path d="M22 22 C23 24 26 24 27 22" strokeWidth="1.2" />
    {/* left heart arms + legs */}
    <path d="M12 28 C9 32 9 38 11 42" strokeWidth="1.3" />
    <path d="M44 28 C46 32 47 38 45 42" strokeWidth="1.3" />
    <path d="M20 38 C18 46 18 54 20 60" strokeWidth="1.4" />
    <path d="M36 38 C38 46 38 54 36 60" strokeWidth="1.4" />

    {/* Right heart character (leaning on left) */}
    <path d="M62 36 C62 36 48 26 48 17 C48 12 51 8 55 8 C57.5 8 60 10 62 13 C64 10 66.5 8 69 8 C73 8 76 12 76 17 C76 26 62 36 62 36Z" strokeWidth="1.5" />
    {/* right heart face */}
    <path d="M56 19 C56 18 57 17.5 57 18.5" strokeWidth="1.2" />
    <path d="M60 18 C60 17 61 16.5 61 17.5" strokeWidth="1.2" />
    {/* smile */}
    <path d="M56 22 C57 24 60 24 61 22" strokeWidth="1.2" />
    {/* right heart arms + legs */}
    <path d="M50 26 C48 30 48 36 50 40" strokeWidth="1.3" />
    <path d="M74 26 C76 30 76 36 74 40" strokeWidth="1.3" />
    <path d="M55 36 C53 44 53 52 55 58" strokeWidth="1.3" />
    <path d="M69 36 C71 44 71 52 69 58" strokeWidth="1.3" />

    {/* hug arm from left to right */}
    <path d="M44 22 C50 20 55 20 58 22" strokeWidth="1.2" />
    {/* hug arm from right to left */}
    <path d="M48 25 C42 23 38 23 34 25" strokeWidth="1.2" />
  </svg>
);

const SketchFlowerFaces = ({ size = 110, opacity = 0.2 }: { size?: number; opacity?: number }) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 110 88" fill="none" style={{ opacity }} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {/* Flower 1 */}
    <circle cx="28" cy="26" r="10" strokeWidth="1.5" />
    <ellipse cx="28" cy="10" rx="4" ry="6" strokeWidth="1.3" />
    <ellipse cx="28" cy="42" rx="4" ry="6" strokeWidth="1.3" />
    <ellipse cx="12" cy="26" rx="6" ry="4" strokeWidth="1.3" />
    <ellipse cx="44" cy="26" rx="6" ry="4" strokeWidth="1.3" />
    <ellipse cx="17" cy="15" rx="4" ry="6" transform="rotate(-45 17 15)" strokeWidth="1.2" />
    <ellipse cx="39" cy="37" rx="4" ry="6" transform="rotate(-45 39 37)" strokeWidth="1.2" />
    <ellipse cx="39" cy="15" rx="4" ry="6" transform="rotate(45 39 15)" strokeWidth="1.2" />
    <ellipse cx="17" cy="37" rx="4" ry="6" transform="rotate(45 17 37)" strokeWidth="1.2" />
    {/* face */}
    <circle cx="24" cy="24" r="1.2" strokeWidth="1" />
    <circle cx="32" cy="24" r="1.2" strokeWidth="1" />
    <path d="M24 29 C25 31 31 31 32 29" strokeWidth="1.2" />
    {/* stem */}
    <path d="M28 52 C28 60 28 70 28 78" strokeWidth="1.4" />
    <path d="M28 64 C23 60 18 60 16 62" strokeWidth="1.2" />
    <path d="M28 58 C33 54 38 54 40 56" strokeWidth="1.2" />

    {/* Flower 2 (slightly smaller, offset) */}
    <circle cx="78" cy="22" r="8" strokeWidth="1.4" />
    <ellipse cx="78" cy="9" rx="3.5" ry="5" strokeWidth="1.2" />
    <ellipse cx="78" cy="35" rx="3.5" ry="5" strokeWidth="1.2" />
    <ellipse cx="65" cy="22" rx="5" ry="3.5" strokeWidth="1.2" />
    <ellipse cx="91" cy="22" rx="5" ry="3.5" strokeWidth="1.2" />
    <ellipse cx="68" cy="12" rx="3.5" ry="5" transform="rotate(-45 68 12)" strokeWidth="1.1" />
    <ellipse cx="88" cy="32" rx="3.5" ry="5" transform="rotate(-45 88 32)" strokeWidth="1.1" />
    <ellipse cx="88" cy="12" rx="3.5" ry="5" transform="rotate(45 88 12)" strokeWidth="1.1" />
    <ellipse cx="68" cy="32" rx="3.5" ry="5" transform="rotate(45 68 32)" strokeWidth="1.1" />
    {/* face */}
    <circle cx="74" cy="20" r="1" strokeWidth="1" />
    <circle cx="82" cy="20" r="1" strokeWidth="1" />
    <path d="M74 25 C75 27 81 27 82 25" strokeWidth="1.1" />
    {/* stem */}
    <path d="M78 46 C78 56 78 66 78 76" strokeWidth="1.3" />
    <path d="M78 60 C73 57 69 58 68 60" strokeWidth="1.1" />
    <path d="M78 54 C83 51 87 52 88 54" strokeWidth="1.1" />
  </svg>
);

/* ---------- Miss-O-Meter ---------- */

const missResponses = [
  { text: "too much", note: "always" },
  { text: "illegal amounts", note: "someone call the authorities" },
  { text: "currently dramatic", note: "very much so" },
  { text: "crying in long distance", note: "it's a lot" },
  { text: "come back immediately", note: "please and thank you" },
];

const FloatingHeartBurst = ({ id }: { id: number }) => {
  const x = (Math.random() - 0.5) * 160;
  const y = -(Math.random() * 100 + 40);
  const size = Math.random() * 10 + 8;
  const delay = Math.random() * 0.3;
  return (
    <motion.div
      key={id}
      className="absolute left-1/2 top-1/2 pointer-events-none text-foreground"
      style={{ translateX: "-50%", translateY: "-50%" }}
      initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
      animate={{ opacity: 0, x, y, scale: 1.2 }}
      transition={{ duration: 1.1, delay, ease: "easeOut" }}
    >
      <DoodleSmallHeart size={size} opacity={0.6} />
    </motion.div>
  );
};

const MissOMeter = () => {
  const [result, setResult] = useState<{ text: string; note: string } | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [showBurst, setShowBurst] = useState(false);
  const [bounceKey, setBounceKey] = useState(0);

  const generate = useCallback(() => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    setShowBurst(false);
    setBounceKey(k => k + 1);
    setTimeout(() => {
      const pick = missResponses[Math.floor(Math.random() * missResponses.length)];
      setResult(pick);
      setSpinning(false);
      setShowBurst(true);
      setBurstKey(k => k + 1);
      setTimeout(() => setShowBurst(false), 1200);
    }, 700);
  }, [spinning]);

  const bounceAnim = {
    y: [0, -22, 0, -12, 0, -6, 0],
    rotate: [0, -6, 6, -4, 4, 0],
    transition: { duration: 0.8, ease: "easeOut" },
  };

  return (
    <div className="relative w-full flex flex-col items-center gap-8">

      {/* Header */}
      <div className="text-center space-y-1">
        <p style={{ ...HandwrittenFont, fontSize: "1.1rem" }} className="text-foreground/40 tracking-wide">
          a very important question
        </p>
        <h3 className="font-serif text-2xl md:text-3xl text-foreground/85">
          How much does Ashu miss you today?
        </h3>
      </div>

      {/* Big round tap button */}
      <div className="relative flex items-center justify-center">
        {showBurst && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <FloatingHeartBurst key={`${burstKey}-${i}`} id={i} />
            ))}
          </div>
        )}

        <motion.button
          data-testid="miss-o-meter-button"
          onClick={generate}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9, rotate: -4 }}
          animate={spinning ? {
            rotate: [0, -10, 10, -7, 7, -4, 4, 0],
            y: [0, -8, 0],
            transition: { duration: 0.65, ease: "easeInOut" },
          } : {}}
          className="relative flex flex-col items-center justify-center cursor-pointer select-none rounded-full"
          style={{
            width: 136,
            height: 136,
            background: "linear-gradient(135deg, rgba(164,195,178,0.45) 0%, rgba(204,227,222,0.55) 100%)",
            border: "2px solid rgba(107,144,128,0.3)",
            boxShadow: "0 8px 28px -6px rgba(107,144,128,0.28), inset 0 1px 0 rgba(255,255,255,0.65)",
          }}
        >
          <motion.div
            animate={!spinning ? {
              scale: [1, 1.14, 1],
              transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
            } : {}}
          >
            <svg width="48" height="44" viewBox="0 0 48 44" fill="none" style={{ opacity: 0.6 }}>
              <path
                d="M24 40 C24 40 4 28 4 16 C4 10 8 6 13 6 C17 6 21 8.5 24 13 C27 8.5 31 6 35 6 C40 6 44 10 44 16 C44 28 24 40 24 40Z"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="rgba(107,144,128,0.18)"
              />
            </svg>
          </motion.div>
          <p style={{ ...HandwrittenFont, fontSize: "1rem", marginTop: 2 }} className="text-foreground/60">
            {spinning ? "hmm..." : "tap me"}
          </p>
        </motion.button>
      </div>

      {/* Result */}
      <AnimatePresence mode="wait">
        {result && !spinning && (
          <motion.div
            key={result.text}
            initial={{ opacity: 0, y: 18, scale: 0.85, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative flex flex-col items-center gap-1 px-10 py-6 rounded-sm"
            style={{
              background: "#f6fff8",
              border: "1px solid rgba(107,144,128,0.25)",
              boxShadow: "0 4px 20px -6px rgba(30,60,50,0.12)",
              minWidth: 220,
            }}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-5 rounded-sm opacity-50" style={{ background: "rgba(164,195,178,0.6)" }} />
            <p style={{ ...HandwrittenFont, fontSize: "2rem" }} className="text-foreground font-semibold text-center leading-tight">
              {result.text}
            </p>
            <p style={{ ...HandwrittenFont, fontSize: "1rem" }} className="text-foreground/45 italic">
              ({result.note})
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {result && !spinning && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={generate}
          style={{ ...HandwrittenFont, fontSize: "1rem" }}
          className="text-foreground/40 underline underline-offset-4 cursor-pointer hover:text-foreground/65 transition-colors"
        >
          ask again
        </motion.button>
      )}
    </div>
  );
};

/* ---------- Polaroid photo card ---------- */

const Polaroid = ({
  src,
  caption,
  rotation,
  delay,
}: {
  src: string;
  caption: string;
  rotation: number;
  delay: number;
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      data-testid={`polaroid-${caption.slice(0, 6)}`}
      initial={{ opacity: 0, y: 40, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: hovered ? 0 : rotation }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      whileHover={{ scale: 1.06, rotate: 0, zIndex: 50 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="cursor-pointer shrink-0"
      style={{ zIndex: hovered ? 50 : 10 }}
    >
      <div
        className="bg-white flex flex-col"
        style={{
          padding: "10px 10px 36px 10px",
          boxShadow: hovered
            ? "0 20px 40px -8px rgba(30,60,50,0.22)"
            : "0 4px 16px -4px rgba(30,60,50,0.14)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div className="overflow-hidden" style={{ width: 180, height: 200 }}>
          <img
            src={src}
            alt={caption}
            className="w-full h-full object-cover"
            style={{ display: "block" }}
          />
        </div>
        <p
          style={{ ...HandwrittenFont, fontSize: "1.05rem", marginTop: 8, textAlign: "center" }}
          className="text-foreground/60"
        >
          {caption}
        </p>
      </div>
    </motion.div>
  );
};

/* ---------- Floating note card ---------- */

const FloatingNote = ({ note, color, delay, rotation }: { note: string; color: string; delay: number; rotation: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      data-testid={`note-card-${note.slice(0, 5)}`}
      onClick={() => setIsOpen(!isOpen)}
      initial={{ opacity: 0, y: 50, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: isOpen ? 0 : rotation }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ scale: 1.06, rotate: 0 }}
      animate={{ y: isOpen ? 0 : [0, -8, 0], rotate: isOpen ? 0 : rotation }}
      transition={{
        y: { duration: 3.5 + delay, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
        rotate: { duration: 0.4 },
        scale: { duration: 0.2 },
      }}
      className={`relative w-48 h-52 sm:w-56 sm:h-60 cursor-pointer p-5 rounded-sm flex items-center justify-center text-center ${color}`}
      style={{
        boxShadow: isOpen ? "0 20px 30px -5px rgba(30,60,50,0.15)" : "0 4px 12px -2px rgba(30,60,50,0.10)",
        zIndex: isOpen ? 50 : 10,
        border: "1px solid rgba(107,144,128,0.2)",
      }}
      layout
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-5 rounded-sm opacity-60" style={{ background: "rgba(164,195,178,0.5)", rotate: "2deg" }} />
      <div className="absolute bottom-0 right-0 w-5 h-5" style={{ background: "rgba(107,144,128,0.12)", clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }} />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3">
            <DoodleSmallHeart size={22} opacity={0.45} />
            <p style={{ ...HandwrittenFont, fontSize: "1.2rem" }} className="text-foreground/60">open me</p>
          </motion.div>
        ) : (
          <motion.div key="open" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} className="w-full h-full flex items-center justify-center">
            <p className="font-serif text-lg sm:text-xl text-foreground leading-relaxed px-1">{note}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ---------- Dream card ---------- */

const DreamCard = ({ doodle, text, delay }: { doodle: React.ReactNode; text: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.7, delay }}
    whileHover={{ x: 6 }}
    className="flex items-center gap-5 py-4 group"
    data-testid={`dream-item-${text.slice(0, 6)}`}
  >
    <div className="shrink-0 text-foreground/50 group-hover:text-foreground/70 transition-colors">{doodle}</div>
    <p style={{ ...HandwrittenFont, fontSize: "1.55rem" }} className="text-foreground/80 leading-none">{text}</p>
    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
      <DoodleSmallHeart size={16} opacity={0.6} />
    </div>
  </motion.div>
);

/* ---------- Main app ---------- */

export default function App() {
  /* ── Game state ── */
  const { toast } = useToast();
  const [xp, setXp] = useState(0);
  const [collected, setCollected] = useState<Set<number>>(new Set());
  const [achievements, setAchievements] = useState<Set<string>>(new Set());

  const addXP = useCallback((n: number) => setXp(x => x + n), []);

  const unlockAchievement = useCallback((id: string) => {
    setAchievements(prev => {
      if (prev.has(id)) return prev;
      const ach = ACHIEVEMENT_CONFIG.find(a => a.id === id);
      if (ach) {
        setXp(x => x + 10);
        toast({ title: `${ach.emoji} Achievement unlocked!`, description: ach.title });
      }
      return new Set([...prev, id]);
    });
  }, [toast]);

  const collectHeart = useCallback((id: number) => {
    setCollected(prev => {
      if (prev.has(id)) return prev;
      const next = new Set([...prev, id]);
      setXp(x => x + 5);
      toast({ title: "💚 Hidden heart found!", description: `${next.size} of ${TOTAL_COLLECTIBLES} collected · +5 xp` });
      return next;
    });
  }, [toast]);

  useEffect(() => {
    if (collected.size === TOTAL_COLLECTIBLES) unlockAchievement("collector");
  }, [collected.size, unlockAchievement]);

  useEffect(() => {
    const t = setTimeout(() => unlockAchievement("arrived"), 2500);
    return () => clearTimeout(t);
  }, []);

  const meterRef = useRef<HTMLElement>(null);
  const notesRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const plansRef = useRef<HTMLElement>(null);
  const gameRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const meterInView  = useInView(meterRef,   { once: true, margin: "-80px" });
  const notesInView  = useInView(notesRef,   { once: true, margin: "-80px" });
  const galleryInView = useInView(galleryRef, { once: true, margin: "-80px" });
  const plansInView  = useInView(plansRef,   { once: true, margin: "-80px" });
  const footerInView = useInView(footerRef,  { once: true, margin: "-80px" });

  useEffect(() => { if (meterInView)   unlockAchievement("meter");   }, [meterInView]);
  useEffect(() => { if (notesInView)   unlockAchievement("notes");   }, [notesInView]);
  useEffect(() => { if (galleryInView) unlockAchievement("gallery"); }, [galleryInView]);
  useEffect(() => { if (plansInView)   unlockAchievement("plans");   }, [plansInView]);
  useEffect(() => { if (footerInView)  unlockAchievement("ending");  }, [footerInView]);

  const notes = [
    { text: "The way you calm me down", color: "bg-[#cce3de]", rotation: -4 },
    { text: "How you still call to check on me", color: "bg-[#f6fff8]", rotation: 3 },
    { text: "Your getting sleepy with me even though it annoys me I love it", color: "bg-[#a4c3b2]", rotation: -2 },
    { text: "How safe you feel to me", color: "bg-[#daeee9]", rotation: 5 },
  ];

  const dreams = [
    { text: "midnight drives", doodle: <DoodleSprig size={34} opacity={0.5} /> },
    { text: "grocery shopping together", doodle: <DoodleLeaf size={32} opacity={0.5} /> },
    { text: "cooking together", doodle: <DoodleFlower size={34} opacity={0.45} /> },
    { text: "lazy Sundays", doodle: <DoodleHeart size={30} opacity={0.45} /> },
    { text: "all the cuddling", doodle: <DoodleStar size={28} opacity={0.5} /> },
  ];

  const photos = [
    { src: photo1, caption: "our weird photobooth expedition", rotation: -4 },
    { src: photo2, caption: "sunny day", rotation: 3 },
    { src: photo3, caption: "our faces lol", rotation: -2 },
    { src: photo4, caption: "him", rotation: 5 },
    { src: photo5, caption: "cold & happy", rotation: -5 },
    { src: photo6, caption: "sunshine", rotation: 2 },
    { src: photo7, caption: "cozy", rotation: -3 },
    { src: photo8, caption: "us being crazy", rotation: 4 },
  ];

  return (
    <GameContext.Provider value={{ xp, collected, achievements, collectHeart, unlockAchievement, addXP }}>
    <div className="min-h-[100dvh] w-full bg-background overflow-x-hidden" style={{ color: "hsl(var(--foreground))" }}>
      <GameHUD />

      {/* Drifting background particles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/5"
            style={{
              width: Math.random() * 16 + 8 + "px",
              height: Math.random() * 16 + 8 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
            animate={{ y: [0, -80, 0], x: [0, (Math.random() - 0.5) * 40, 0], opacity: [0.08, 0.22, 0.08] }}
            transition={{ duration: Math.random() * 10 + 12, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      {/* ── Sketch illustration background decorations ── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden text-foreground">
        {/* Couple running toward each other — upper right */}
        <motion.div
          className="absolute"
          style={{ right: "1%", top: "6%" }}
          animate={{ y: [0, -10, 0], rotate: [0, 1.5, -1.5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <SketchCoupleRunning size={150} opacity={0.18} />
        </motion.div>

        {/* Couple hugging — mid left */}
        <motion.div
          className="absolute"
          style={{ left: "0%", top: "36%" }}
          animate={{ y: [0, -8, 0], rotate: [0, -2, 1.5, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <SketchCoupleHug size={110} opacity={0.18} />
        </motion.div>

        {/* Heart pair — lower right */}
        <motion.div
          className="absolute"
          style={{ right: "2%", top: "63%" }}
          animate={{ y: [0, -12, 0], rotate: [0, 2, -2, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <SketchHeartPair size={120} opacity={0.17} />
        </motion.div>

        {/* Flower faces — lower left */}
        <motion.div
          className="absolute"
          style={{ left: "0%", top: "76%" }}
          animate={{ y: [0, -9, 0], rotate: [0, -1.5, 1.5, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        >
          <SketchFlowerFaces size={130} opacity={0.16} />
        </motion.div>
      </div>

      {/* ── HERO ─────────────────────────────── */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 sm:px-12 py-24 text-center z-10">
        <CollectibleHeart id={0} style={{ top: "18%", right: "6%" }} />
        <CollectibleHeart id={1} style={{ bottom: "28%", left: "7%" }} />
        <motion.div className="absolute top-16 left-8 sm:left-20 text-foreground" animate={{ rotate: [0, 8, -6, 0], y: [0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
          <DoodleSprig size={48} opacity={0.22} />
        </motion.div>
        <motion.div className="absolute top-20 right-10 sm:right-24 text-foreground" animate={{ rotate: [0, -10, 8, 0], y: [0, -4, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}>
          <DoodleFlower size={52} opacity={0.2} />
        </motion.div>
        <motion.div className="absolute bottom-28 left-12 sm:left-28 text-foreground" animate={{ y: [0, -5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}>
          <DoodleHeart size={36} opacity={0.2} />
        </motion.div>
        <motion.div className="absolute bottom-32 right-8 sm:right-20 text-foreground" animate={{ rotate: [0, 15, -10, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}>
          <DoodleStar size={32} opacity={0.22} />
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease: "easeOut" }} className="max-w-3xl space-y-6">
          <motion.p initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1 }} style={{ ...HandwrittenFont, fontSize: "1.4rem" }} className="text-foreground/50 mb-2">
            just for you
          </motion.p>
          <h1 data-testid="hero-heading" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-[1.2]">
            This is just a tiny place for us, for the days distance feels bigger than it should.
          </h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }} className="flex justify-center pt-2">
            <DoodleWave width={140} opacity={0.3} />
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8, duration: 1 }} className="absolute bottom-10 flex flex-col items-center gap-2 text-foreground/35">
          <p style={{ ...HandwrittenFont, fontSize: "1.05rem" }}>scroll softly</p>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="w-[1px] h-10 bg-gradient-to-b from-foreground/35 to-transparent" />
        </motion.div>
      </section>

      {/* ── MISS-O-METER ─────────────────────── */}
      <section ref={meterRef as React.RefObject<HTMLElement>} className="relative py-20 px-6 z-10 flex justify-center overflow-visible">
        <CollectibleHeart id={2} style={{ top: "12%", left: "3%" }} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1 }}
          className="w-full max-w-lg rounded-2xl px-16 py-12 text-center overflow-visible"
          style={{
            background: "rgba(204,227,222,0.28)",
            border: "1.5px dashed rgba(107,144,128,0.35)",
          }}
        >
          <MissOMeter />
        </motion.div>
      </section>

      {/* ── REASONS I LOVE YOU ───────────────── */}
      <section ref={notesRef as React.RefObject<HTMLElement>} className="relative min-h-screen py-28 px-6 sm:px-12 z-10">
        <CollectibleHeart id={3} style={{ top: "8%", right: "4%" }} />
        <CollectibleHeart id={4} style={{ bottom: "15%", left: "5%" }} />
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1 }} className="text-center mb-20 relative">
            <div className="absolute -left-4 sm:left-8 top-0 text-foreground"><DoodleLeaf size={40} opacity={0.25} /></div>
            <div className="absolute -right-4 sm:right-8 top-0 text-foreground"><DoodleLeaf size={40} opacity={0.25} /></div>
            <h2 data-testid="reasons-heading" className="text-4xl md:text-5xl font-serif text-foreground mb-3">Reasons I Love You</h2>
            <p style={{ ...HandwrittenFont, fontSize: "1.25rem" }} className="text-foreground/50 mb-4">(there are more, these are just a few)</p>
            <div className="flex justify-center"><DoodleUnderline width={180} opacity={0.3} /></div>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-14 lg:gap-18">
            {notes.map((note, idx) => (
              <FloatingNote key={idx} note={note.text} color={note.color} delay={idx * 0.18} rotation={note.rotation} />
            ))}
          </div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 1 }} className="flex justify-center gap-10 mt-20 text-foreground">
            {[20, 14, 22, 14, 20].map((size, i) => (
              <DoodleSmallHeart key={i} size={size} opacity={i % 2 === 0 ? 0.3 : 0.2} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PHOTOS ───────────────────────────── */}
      <section ref={galleryRef as React.RefObject<HTMLElement>} className="relative py-28 px-6 sm:px-12 z-10 overflow-hidden" style={{ background: "rgba(107,144,128,0.07)" }}>
        <CollectibleHeart id={5} style={{ top: "6%", right: "4%" }} />
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1 }} className="text-center mb-16">
            <motion.div className="flex justify-center mb-4 text-foreground" animate={{ y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
              <DoodleHeart size={40} opacity={0.35} />
            </motion.div>
            <h2 data-testid="photos-heading" className="text-4xl md:text-5xl font-serif text-foreground mb-3">Some of My Fav Moments of Us</h2>
            <p style={{ ...HandwrittenFont, fontSize: "1.3rem" }} className="text-foreground/55 italic">the ones i keep coming back to</p>
            <div className="flex justify-center mt-4"><DoodleWave width={110} opacity={0.28} /></div>
          </motion.div>

          {/* Polaroid scatter grid */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
            {photos.map((photo, idx) => (
              <Polaroid
                key={idx}
                src={photo.src}
                caption={photo.caption}
                rotation={photo.rotation}
                delay={idx * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── THINGS WE'LL DO ───────────────────── */}
      <section ref={plansRef as React.RefObject<HTMLElement>} className="relative min-h-screen py-28 px-6 sm:px-12 z-10" style={{ background: "rgba(164,195,178,0.12)" }}>
        <CollectibleHeart id={6} style={{ top: "32%", left: "3%" }} />
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1 }} className="text-center mb-16">
            <motion.div className="flex justify-center mb-4 text-foreground" animate={{ rotate: [0, 10, -8, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
              <DoodleFlower size={50} opacity={0.3} />
            </motion.div>
            <h2 data-testid="future-heading" className="text-4xl md:text-5xl font-serif text-foreground mb-3">Things We'll Do Together</h2>
            <p style={{ ...HandwrittenFont, fontSize: "1.3rem" }} className="text-foreground/55 italic">everything we're saving for later...</p>
            <div className="flex justify-center mt-4"><DoodleWave width={110} opacity={0.28} /></div>
          </motion.div>

          <div className="border-t border-primary/15 mb-10" />
          <div className="flex flex-col divide-y divide-primary/10">
            {dreams.map((dream, idx) => (
              <DreamCard key={idx} text={dream.text} doodle={dream.doodle} delay={idx * 0.12} />
            ))}
          </div>
        </div>
      </section>

      {/* ── MINI-GAME ─────────────────────────── */}
      <section ref={gameRef as React.RefObject<HTMLElement>} className="relative py-20 px-6 z-10 flex justify-center" style={{ background: "rgba(204,227,222,0.15)" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1 }}
          className="w-full max-w-lg rounded-2xl px-8 py-12 text-center"
          style={{ background: "rgba(246,255,248,0.7)", border: "1.5px dashed rgba(107,144,128,0.3)" }}
        >
          <HeartCatchGame />
        </motion.div>
      </section>

      {/* ── FOOTER ───────────────────────────── */}
      <section ref={footerRef as React.RefObject<HTMLElement>} className="relative h-[80vh] flex flex-col items-center justify-center px-6 text-center z-10">
        <CollectibleHeart id={7} style={{ top: "18%", right: "8%" }} />
        <div className="absolute top-12 left-10 text-foreground"><DoodleSprig size={44} opacity={0.18} /></div>
        <div className="absolute top-12 right-10 text-foreground"><DoodleSprig size={44} opacity={0.18} /></div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.4 }} className="max-w-2xl space-y-8 flex flex-col items-center">
          <motion.div className="text-foreground" animate={{ y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <DoodleHeart size={40} opacity={0.4} />
          </motion.div>
          <h2 data-testid="closing-text" className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground/90 leading-relaxed">
            Until then, you're always with me.
          </h2>
          <p style={{ ...HandwrittenFont, fontSize: "1.4rem" }} className="text-foreground/50">saving all of these for us</p>
          <div className="flex justify-center"><DoodleUnderline width={140} opacity={0.25} /></div>
        </motion.div>
      </section>

      <Toaster />
    </div>
    </GameContext.Provider>
  );
}
