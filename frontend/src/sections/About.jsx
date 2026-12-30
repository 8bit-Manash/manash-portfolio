import { motion } from "framer-motion";
import Portrait from "../components/Portrait";

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay: d, ease: [0.16, 1, 0.3, 1] },
});

const SKILLS = {
  Languages: ["Python", "JavaScript", "C++", "Java", "SQL", "HTML/CSS"],
  Frameworks: ["React.js", "Django", "FastAPI", "PySpark", "NumPy", "Pandas"],
  "Cloud & DB": [
    "MySQL",
    "MongoDB",
    "Snowflake",
    "AWS EC2",
    "Docker",
    "ChromaDB",
  ],
  "AI & APIs": [
    "OpenAI API",
    "Hugging Face",
    "Ollama",
    "Llama 3",
    "RAG",
    "Twilio",
  ],
};
const GAMES = [
  ["PUBG Mobile", "Ace Eliminator", "Zone control · clutch plays"],
  ["Call of Duty", "Ranked Player", "Hardpoint specialist · aggressive push"],
  ["Valorant", "Competitive", "Precision aim · post-plant mentality"],
  ["Cricket", "Active Player", "MSD fan · finisher's mentality"],
];
const PLACES = [
  ["Mountains", "Himalayas & Western Ghats"],
  ["Beaches", "South India coastline"],
  ["Heritage", "Temples & history"],
  ["Cities", "Bengaluru · Mumbai · Delhi"],
  ["Road Trips", "Random drives, best vibes"],
  ["Next Stop", "TBD · always planning", true],
];
const TOPICS = [
  ["💻", "Tech & Coding", "Tutorials & tips"],
  ["✈️", "Travel Vlogs", "Exploring India"],
  ["🎮", "Gaming", "PUBG clips & gameplays"],
  ["🤖", "AI Tools", "Gyaan (knowledge) shots"],
];

function Quest({ kanji, tag, title, delay, children }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      onMouseMove={onMove}
      initial={{ opacity: 0, x: -50, skewX: -4 }}
      whileInView={{ opacity: 1, x: 0, skewX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group glass relative overflow-hidden rounded-2xl p-7 transition-colors hover:border-[#4C8DFF]/70"
    >
      <span className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#7DE8FF] to-[#4C8DFF] transition-all duration-500 group-hover:w-full" />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(76,141,255,.2), transparent 60%)",
        }}
      />
      <span className="pointer-events-none absolute -right-2 -top-4 select-none text-[8rem] font-bold leading-none text-white/[0.06]">
        {kanji}
      </span>
      <div className="relative">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-[4px] text-[#7DE8FF]">
          {tag}
        </div>
        <h3 className="mb-5 font-bebas text-3xl font-bold text-white">
          {title}
        </h3>
        {children}
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section className="relative px-8 lg:px-20 pb-24 pt-4">
      {/* WHO I AM */}
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,26rem)_1fr]">
        <motion.div {...fade(0)} className="relative mx-auto w-full max-w-sm">
          <Portrait />
          <motion.div
            className="absolute bottom-2 right-0 -skew-x-12 bg-gradient-to-r from-[#4C8DFF] to-[#7C5CFF] px-6 py-3 shadow-[4px_4px_0_#FF3B5C]"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="skew-x-12">
              <div className="font-bebas text-4xl font-bold leading-none text-white">
                3+
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[2px] text-white/85">
                Years Exp
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div>
          <motion.p
            className="mb-5 text-[15px] leading-relaxed text-white/70"
            {...fade(0.1)}
          >
            Full Stack Engineer at{" "}
            <span className="font-semibold text-[#7DE8FF]">Avo Automation</span>
            , Bengaluru. Building education platforms, automation systems, and
            AI-powered tools. Previously SDE at Meeraq, 2+ years on ReactJS +
            Django.
          </motion.p>
          <motion.p
            className="mb-9 text-[15px] leading-relaxed text-white/60"
            {...fade(0.15)}
          >
            Off-screen: clutching PUBG lobbies at Ace Eliminator, cheering for
            MSD, exploring new routes, and grinding LeetCode past midnight.
          </motion.p>

          {Object.entries(SKILLS).map(([cat, items], ci) => (
            <motion.div key={cat} className="mb-5" {...fade(0.2 + ci * 0.06)}>
              <div className="mb-2.5 font-mono text-[9px] uppercase tracking-[4px] text-[#4C8DFF]">
                {cat}
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span
                    key={s}
                    className="cursor-default rounded-md border border-white/15 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white/60 transition-all hover:-translate-y-0.5 hover:border-[#7DE8FF]/70 hover:bg-[#7DE8FF]/10 hover:text-[#7DE8FF]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          <motion.div
            className="mt-8 flex gap-4 border-l-2 border-[#4C8DFF] bg-[#4C8DFF]/[0.08] p-5"
            {...fade(0.45)}
          >
            <div>
              <div className="mb-1 font-mono text-[9px] uppercase tracking-[3px] text-[#4C8DFF]">
                Education
              </div>
              <div className="font-semibold text-white">
                RNS Institute of Technology
              </div>
              <div className="font-mono text-sm text-white/50">
                B.E. Information Science · CGPA 9.21 · 2019–2023
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* SIDE QUESTS = old Gaming / Travel / YouTube */}
      <div className="mx-auto mt-28 max-w-7xl">
        <motion.div className="mb-12" {...fade(0)}>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#7DE8FF] pulse-dot" />
            <span className="font-mono text-[10px] uppercase tracking-[5px] text-[#7DE8FF]">
              Beyond the code
            </span>
          </div>
          <h2 className="font-bebas text-5xl font-extrabold leading-none text-white sm:text-7xl">
            Side <span className="grad-text text-shine">Quests</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          <Quest kanji="ゲーム" tag="Gaming" title="In The Arena" delay={0}>
            <div className="space-y-4">
              {GAMES.map(([g, rank, d]) => (
                <div key={g} className="border-b border-white/10 pb-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-white">{g}</span>
                    <span className="rounded bg-[#FF3B5C]/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#FF3B5C]">
                      {rank}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-white/45">
                    {d}
                  </div>
                </div>
              ))}
            </div>
          </Quest>

          <Quest kanji="旅" tag="Travel" title="Explorer Mode" delay={0.1}>
            <p className="mb-5 border-l-2 border-[#7DE8FF] pl-4 font-mono text-xs italic text-white/50">
              "The world is too big to stay in one terminal. I commit code by
              day and explore coordinates by night."
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {PLACES.map(([n, s, next]) => (
                <div
                  key={n}
                  className={`rounded-lg border p-3 ${next ? "border-[#FF3B5C]/70 bg-[#FF3B5C]/10" : "border-white/10 bg-white/[0.03]"}`}
                >
                  <div className="text-sm font-semibold text-white">
                    {n}
                    {next && <span className="ml-1 text-[#FF3B5C]">◆</span>}
                  </div>
                  <div className="mt-0.5 font-mono text-[9px] leading-snug text-white/45">
                    {s}
                  </div>
                </div>
              ))}
            </div>
          </Quest>

          <Quest kanji="動画" tag="YouTube" title="Content Creator" delay={0.2}>
            <p className="mb-5 text-sm leading-relaxed text-white/60">
              Running{" "}
              <span className="font-semibold text-[#7DE8FF]">Gyaan Shots</span>,
              dropping knowledge on tech, coding tips, travel vlogs, and gaming
              content.
            </p>
            <div className="mb-6 space-y-1">
              {TOPICS.map(([ic, t, s]) => (
                <div
                  key={t}
                  className="flex items-center gap-3 border-b border-white/10 py-2.5"
                >
                  <span className="w-7 text-xl">{ic}</span>
                  <div>
                    <div className="text-sm font-semibold text-white">{t}</div>
                    <div className="font-mono text-[9px] text-white/45">
                      {s}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="https://www.youtube.com/@gyaanshots-no1"
              target="_blank"
              rel="noreferrer"
              className="btn-sweep inline-block -skew-x-12 bg-[#ff0033] px-7 py-3 font-mono text-[11px] font-bold uppercase tracking-[3px] text-white shadow-[4px_4px_0_#4C8DFF] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#4C8DFF]"
            >
              <span className="block skew-x-12">▶ Subscribe</span>
            </a>
          </Quest>
        </div>
      </div>
    </section>
  );
}
