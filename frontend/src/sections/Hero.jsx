import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, animate, useMotionValue, useSpring } from "framer-motion";
import { useTypewriter } from "../hooks";
import { HERO_ROLES } from "../data";
import Portrait from "../components/Portrait";

const STATS = [
  [350, "+", "LeetCode Solved", 0],
  [9.21, "", "CGPA", 2],
  [361, "", "CodeChef Rank", 0],
  [3, "+", "Years Exp", 0],
];
const BADGES = ["🏏 MSD Fan", "🎮 PUBG Ace", "✈️ Explorer", "📺 Creator"];
const TECH = [
  "React",
  "Django",
  "FastAPI",
  "Python",
  "Java",
  "RAG",
  "Llama 3",
  "AWS",
  "Docker",
  "MongoDB",
  "Snowflake",
  "PySpark",
];
const CHIPS = [
  ["React", "top-[12%] -left-2 sm:-left-8", 0],
  ["Django", "top-[46%] -right-2 sm:-right-8", 1.2],
  ["AI / RAG", "bottom-[16%] -left-2 sm:-left-6", 2.2],
];

function Count({ to, suffix, dec }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = animate(0, to, {
      duration: 2,
      delay: 0.9,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(dec) + suffix;
      },
    });
    return () => c.stop();
  }, [to, suffix, dec]);
  return (
    <span ref={ref}>
      {(0).toFixed(dec)}
      {suffix}
    </span>
  );
}

function Tilt({ children }) {
  const rx = useMotionValue(0),
    ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 100, damping: 14 }),
    sy = useSpring(ry, { stiffness: 100, damping: 14 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

// letter-by-letter "slash in" reveal; colour runs ice-blue -> violet across the word if gradient is true
function Letters({ text, delay = 0, gradient = false }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          style={
            gradient
              ? { color: `hsl(${195 + (60 * i) / (text.length - 1)} 100% 68%)` }
              : undefined
          }
          initial={{ opacity: 0, y: 50, skewX: -25, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, skewX: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

const up = (d) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d, ease: [0.16, 1, 0.3, 1] },
});
const NAME = { fontSize: "clamp(44px,6.4vw,100px)" };

export default function Hero() {
  const role = useTypewriter(HERO_ROLES);
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      <div className="flex-1 max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-12 lg:gap-14 items-center px-8 lg:px-20 pt-28 lg:pt-32 pb-14">
        {/* LEFT: text */}
        <div className="order-last lg:order-first">
          <motion.div
            {...up(0.1)}
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#7DE8FF] pulse-dot" />
            <span className="font-mono text-[10px] tracking-[3px] uppercase text-white/80">
              Open to opportunities
            </span>
          </motion.div>

          <h1
            className="font-bebas font-extrabold text-white leading-[0.95] animate-glitch"
            style={NAME}
          >
            <Letters text="MANASH" delay={0.2} />
            <br />
            <Letters text="MADHUKAR" delay={0.5} gradient />
          </h1>
          <motion.p
            {...up(1)}
            className="mt-3 mb-5 text-sm tracking-[0.35em] text-white/40"
          >
            マナシュ・マドゥカル
          </motion.p>

          <motion.p
            {...up(1.1)}
            className="font-mono text-sm uppercase tracking-widest mb-7 text-[#7DE8FF] min-h-[1.5em]"
          >
            {"> "}
            {role}
            <span className="animate-blink ml-0.5">_</span>
          </motion.p>

          <motion.div {...up(1.2)} className="flex flex-wrap gap-2 mb-9">
            {BADGES.map((b) => (
              <motion.span
                key={b}
                whileHover={{ y: -3, scale: 1.05 }}
                className="glass px-3 py-1 rounded-full font-mono text-[10px] tracking-widest uppercase text-white/80 cursor-default"
              >
                {b}
              </motion.span>
            ))}
          </motion.div>

          <motion.div {...up(1.3)} className="flex flex-wrap gap-5">
            <Link
              to="/projects"
              className="btn-sweep -skew-x-12 px-9 py-3.5 font-mono text-[11px] tracking-[3px] uppercase font-bold text-white bg-gradient-to-r from-[#4C8DFF] to-[#7C5CFF] shadow-[5px_5px_0_#FF3B5C] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_#FF3B5C] transition-all"
            >
              <span className="block skew-x-12">View My Work</span>
            </Link>
            <Link
              to="/contact"
              className="-skew-x-12 border border-[#7DE8FF]/50 bg-white/5 px-9 py-3.5 font-mono text-[11px] tracking-[3px] uppercase text-white/90 hover:bg-[#7DE8FF]/10 hover:text-[#7DE8FF] hover:-translate-y-1 transition-all"
            >
              <span className="block skew-x-12">Let's Talk</span>
            </Link>
          </motion.div>

          <motion.div
            {...up(1.45)}
            className="flex flex-wrap gap-x-10 gap-y-6 mt-12"
          >
            {STATS.map(([n, s, l, d]) => (
              <div key={l}>
                <div className="font-bebas font-bold text-4xl leading-none text-white">
                  <Count to={n} suffix={s} dec={d} />
                </div>
                <div className="font-mono text-[9px] tracking-[2px] uppercase mt-1.5 text-white/50">
                  {l}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT: photo melts into the theme (no frame), shown first on mobile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-first lg:order-last mx-auto w-full max-w-[17rem] sm:max-w-sm lg:max-w-md"
        >
          <Tilt>
            <Portrait>
              {CHIPS.map(([t, pos, d]) => (
                <motion.span
                  key={t}
                  className={`glass absolute ${pos} rounded-lg px-3 py-1.5 font-mono text-[10px] tracking-[2px] uppercase text-[#7DE8FF]`}
                  style={{ boxShadow: "0 0 24px rgba(76,141,255,.45)" }}
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 4,
                    delay: d,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {t}
                </motion.span>
              ))}
              <span className="absolute -right-2 sm:-right-10 top-6 hidden sm:block font-bebas text-3xl tracking-[0.3em] text-white/25 select-none [writing-mode:vertical-rl]">
                開発者
              </span>
            </Portrait>
          </Tilt>
        </motion.div>
      </div>

      {/* tech marquee */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-white/[0.03] py-4">
        <div className="flex w-max animate-marquee gap-12">
          {[...TECH, ...TECH].map((t, i) => (
            <span key={i} className="flex items-center gap-12">
              <span
                className="font-bebas font-bold text-2xl tracking-widest text-transparent"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,.4)" }}
              >
                {t}
              </span>
              <span className="text-[#4C8DFF]">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
