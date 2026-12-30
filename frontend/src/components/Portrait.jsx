import { motion } from "framer-motion";

// Photo with NO box: soft-faded edges + energy aura + rotating magic circle + power-up rings.
const MASK =
  "radial-gradient(ellipse 50% 46% at 50% 46%, #000 50%, rgba(0,0,0,.55) 76%, transparent 100%)";

function MagicCircle() {
  const tri1 = "200,50 329.9,275 70.1,275",
    tri2 = "200,350 329.9,125 70.1,125";
  return (
    <>
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -inset-[14%] animate-spin-slow"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="196"
          stroke="#4C8DFF"
          strokeOpacity=".55"
          strokeDasharray="2 9"
        />
        <circle
          cx="200"
          cy="200"
          r="178"
          stroke="#7C5CFF"
          strokeOpacity=".6"
          strokeWidth="1.5"
        />
        <polygon points={tri1} stroke="#7DE8FF" strokeOpacity=".35" />
        <polygon points={tri2} stroke="#7DE8FF" strokeOpacity=".35" />
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i * 10 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={200 + 178 * Math.cos(a)}
              y1={200 + 178 * Math.sin(a)}
              x2={200 + (i % 3 ? 170 : 162) * Math.cos(a)}
              y2={200 + (i % 3 ? 170 : 162) * Math.sin(a)}
              stroke="#7DE8FF"
              strokeOpacity=".7"
            />
          );
        })}
      </svg>
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-[6%] animate-spin-rev"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="150"
          stroke="#4C8DFF"
          strokeOpacity=".4"
          strokeDasharray="14 6 2 6"
        />
        <circle
          cx="200"
          cy="200"
          r="132"
          stroke="#7DE8FF"
          strokeOpacity=".25"
        />
      </svg>
    </>
  );
}

export default function Portrait({
  position = "58% 20%",
  className = "",
  children,
}) {
  return (
    <div className={`relative aspect-[4/5] ${className}`}>
      {/* aura */}
      <motion.div
        className="absolute inset-[6%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(76,141,255,.6), rgba(124,92,255,.28) 45%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* power-up rings */}
      {[0, 1.6].map((d) => (
        <motion.div
          key={d}
          className="absolute inset-[18%] rounded-full border border-[#7DE8FF]/60"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1.5, opacity: [0, 0.6, 0] }}
          transition={{
            duration: 3.2,
            delay: d,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
      <MagicCircle />
      <img
        src="/manash.png"
        alt="Manash Madhukar"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          objectPosition: position,
          WebkitMaskImage: MASK,
          maskImage: MASK,
          filter: "contrast(1.1) saturate(1.15)",
        }}
      />
      {children}
    </div>
  );
}
