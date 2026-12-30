import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { InPageCtx } from "../hooks";

const LINKS = [
  ["GitHub", "https://github.com/8bit-Manash"],
  ["LinkedIn", "https://www.linkedin.com/in/manash-madhukar-4311a8200/"],
  ["YouTube", "https://www.youtube.com/@gyaanshots-no1"],
];

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-8 lg:px-20 py-10 flex flex-col md:flex-row items-center justify-between gap-5">
      <span className="font-bebas text-xl font-bold tracking-[3px] text-white">
        MM<span className="text-[#7DE8FF]">.</span>DEV
      </span>
      <p className="font-mono text-[9px] tracking-[3px] uppercase text-white/40">
        © 2026 Manash Madhukar · Full Stack · Bengaluru
      </p>
      <div className="flex gap-6">
        {LINKS.map(([l, h]) => (
          <a
            key={l}
            href={h}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[9px] tracking-[2px] uppercase text-white/50 hover:text-[#7DE8FF] transition-colors"
          >
            {l}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default function PageLayout({ children, tag, title, accent }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen">
      {tag && title && (
        <div className="relative overflow-hidden px-8 lg:px-20 pt-36 pb-14">
          <motion.div
            className="absolute right-0 top-1/2 -translate-y-1/2 font-bebas font-extrabold select-none pointer-events-none whitespace-nowrap"
            style={{
              fontSize: "12vw",
              color: "transparent",
              WebkitTextStroke: "1px rgba(76,141,255,.22)",
            }}
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {accent}
          </motion.div>
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="w-2 h-2 rounded-full bg-[#7DE8FF] pulse-dot" />
              <span className="font-mono text-[10px] tracking-[5px] uppercase text-[#7DE8FF]">
                {tag}
              </span>
            </motion.div>
            <motion.h1
              className="font-bebas font-extrabold leading-none grad-text text-shine animate-glitch"
              style={{
                fontSize: "clamp(40px,8vw,104px)",
                letterSpacing: "1px",
              }}
              initial={{ opacity: 0, x: -60, skewX: -12 }}
              animate={{ opacity: 1, x: 0, skewX: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {title}
            </motion.h1>
            <motion.div
              className="mt-5 h-[3px] w-28 origin-left -skew-x-[30deg]"
              style={{
                background: "linear-gradient(90deg,#7DE8FF,#4C8DFF,#FF3B5C)",
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </div>
        </div>
      )}
      <main className="relative z-10">
        <InPageCtx.Provider value={true}>{children}</InPageCtx.Provider>
      </main>
      <Footer />
    </div>
  );
}
