import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Car, ShoppingCart, Coffee, Moon, CloudSun, Stars } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";

// Note component
const FloatingNote = ({ note, color, delay, rotation }: { note: string; color: string; delay: number; rotation: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      data-testid={`note-card-${note.slice(0, 5)}`}
      onClick={() => setIsOpen(!isOpen)}
      initial={{ opacity: 0, y: 50, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay }}
      whileHover={{ scale: 1.05 }}
      animate={{
        y: [0, -10, 0],
      }}
      // @ts-ignore - framer-motion typing issue with repeat
      transition={{
        y: {
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: delay % 2,
        },
        opacity: { duration: 0.8 },
        rotate: { duration: 0.4 }
      }}
      className={`relative w-48 h-48 sm:w-64 sm:h-64 cursor-pointer p-6 shadow-md rounded-sm flex items-center justify-center text-center ${color}`}
      style={{
        boxShadow: isOpen ? "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" : "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
        zIndex: isOpen ? 50 : 10
      }}
      layout
    >
      {/* Tape piece */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-white/40 backdrop-blur-sm shadow-sm rotate-2 opacity-70"></div>
      
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-2"
          >
            <Heart className="w-6 h-6 text-foreground/40" />
            <p className="font-serif italic text-lg text-foreground/60">Open me</p>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="w-full h-full flex items-center justify-center"
          >
            <p className="font-serif text-xl sm:text-2xl text-foreground leading-relaxed">{note}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Dream Card Component
const DreamCard = ({ icon: Icon, text, delay }: { icon: any; text: string; delay: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay }}
      className="flex items-center gap-6 p-4 sm:p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-primary/10 hover:bg-white/80 transition-colors shadow-sm"
    >
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
        <Icon className="w-6 h-6" strokeWidth={1.5} />
      </div>
      <p className="font-sans text-lg sm:text-xl text-foreground/80 tracking-wide">{text}</p>
    </motion.div>
  );
};

export default function App() {
  const notes = [
    { text: "The way you calm me down", color: "bg-[#fef9c3]", rotation: -3 }, // soft yellow
    { text: "How you still call to check on me", color: "bg-[#fce7f3]", rotation: 4 }, // blush pink
    { text: "Your getting sleepy with me even though it annoys me I love it", color: "bg-[#d1fae5]", rotation: -2 }, // mint green
    { text: "How safe you feel to me", color: "bg-[#ede9fe]", rotation: 5 }, // lavender
  ];

  const dreams = [
    { text: "midnight drives", icon: Car },
    { text: "grocery shopping together", icon: ShoppingCart },
    { text: "cooking together", icon: Coffee },
    { text: "lazy Sundays", icon: CloudSun },
    { text: "all the cuddling", icon: Moon },
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-background overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      
      {/* Floating background particles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/5 blur-[1px]"
            style={{
              width: Math.random() * 20 + 10 + "px",
              height: Math.random() * 20 + 10 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            // @ts-ignore
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 sm:px-12 py-24 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="max-w-3xl space-y-8"
        >
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex justify-center mb-8"
          >
            <Heart className="w-8 h-8 text-primary/40 fill-primary/10" strokeWidth={1} />
          </motion.div>
          <h1 
            data-testid="hero-heading"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-[1.2] sm:leading-[1.1]"
          >
            This is just a tiny place for us, for the days distance feels bigger than it should.
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-3 text-foreground/40"
        >
          <span className="text-sm font-sans tracking-widest uppercase">Scroll softly</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            // @ts-ignore
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-foreground/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* Reasons Section */}
      <section className="relative min-h-screen py-32 px-6 sm:px-12 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-center mb-24"
          >
            <h2 data-testid="reasons-heading" className="text-4xl md:text-5xl font-serif text-foreground mb-4">Reasons I Love You</h2>
            <div className="w-12 h-[1px] bg-primary/30 mx-auto"></div>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16 lg:gap-20 perspective-1000">
            {notes.map((note, idx) => (
              <FloatingNote 
                key={idx}
                note={note.text}
                color={note.color}
                delay={idx * 0.2}
                rotation={note.rotation}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Future Section */}
      <section className="relative min-h-screen py-32 px-6 sm:px-12 z-10 bg-white/20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-center mb-20"
          >
            <h2 data-testid="future-heading" className="text-4xl md:text-5xl font-serif text-foreground mb-6">Things We'll Do Together</h2>
            <p className="font-serif italic text-xl text-foreground/60">Everything we're saving for later...</p>
            <div className="w-12 h-[1px] bg-primary/30 mx-auto mt-8"></div>
          </motion.div>

          <div className="flex flex-col gap-4 sm:gap-6">
            {dreams.map((dream, idx) => (
              <DreamCard 
                key={idx}
                text={dream.text}
                icon={dream.icon}
                delay={idx * 0.15}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Closing */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5 }}
          className="max-w-2xl space-y-12 flex flex-col items-center"
        >
          <Stars className="w-8 h-8 text-primary/30" strokeWidth={1} />
          <h2 
            data-testid="closing-text"
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground/90 leading-relaxed"
          >
            Until then, you're always with me.
          </h2>
          <p className="font-serif italic text-lg md:text-xl text-foreground/50">
            Saving all of these for us.
          </p>
        </motion.div>
      </section>
      
      <Toaster />
    </div>
  );
}
