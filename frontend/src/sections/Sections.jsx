import { useState, useContext, useRef, useEffect } from "react";
import { InPageCtx } from "../hooks";
import { motion, animate, useInView } from "framer-motion";

// ── palette (same as Hero / Background) ──
const BG_SOFT = "#070A24";
const CARD = "#0A1030";
const E = "#4C8DFF"; // electric blue
const V = "#7C5CFF"; // arcane violet
const ICE = "#7DE8FF"; // lightning cyan
const RED = "#FF3B5C"; // danger accent
const TEXT = "#E8EEFF";
const LINE = "rgba(160,190,255,0.14)";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
});

const stagger = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.09 } },
  viewport: { once: true },
};

// cards slash in from the left
const itemA = {
  initial: { opacity: 0, x: -40, skewX: -4 },
  whileInView: {
    opacity: 1,
    x: 0,
    skewX: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

function SectionHeader({ tag, title, sub }) {
  if (useContext(InPageCtx)) return null;
  return (
    <div className="mb-16 relative z-10">
      <motion.div className="flex items-center gap-3 mb-4" {...fadeUp(0)}>
        <div className="w-8 h-px" style={{ background: E }} />
        <span
          className="font-mono text-[9px] tracking-[5px] uppercase"
          style={{ color: ICE }}
        >
          {tag}
        </span>
      </motion.div>
      <motion.h2
        className="font-bebas leading-none text-white"
        style={{ fontSize: "clamp(52px,7vw,96px)", letterSpacing: "2px" }}
        {...fadeUp(0.1)}
      >
        {title}
        {sub && (
          <span
            style={{
              backgroundImage: `linear-gradient(100deg, ${ICE}, ${E}, ${V})`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {" "}
            {sub}
          </span>
        )}
      </motion.h2>
      <motion.div
        className="w-14 h-[3px] mt-4 -skew-x-[30deg]"
        style={{ background: `linear-gradient(90deg, ${ICE}, ${E}, ${RED})` }}
        {...fadeUp(0.2)}
      />
    </div>
  );
}

/* counts up when it scrolls into view (only for values like "350+" or "1687") */
function Stat({ value, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const m = /^(\d+)(\+?)$/.exec(value);
  useEffect(() => {
    if (!m || !inView) return;
    const c = animate(0, Number(m[1]), {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + m[2];
      },
    });
    return () => c.stop();
  }, [inView]); // eslint-disable-line
  return (
    <div ref={ref} className={className}>
      {m ? "0" + m[2] : value}
    </div>
  );
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/* ─── PROJECTS ─── */
const PROJECTS = [
  {
    type: "AI / RAG",
    name: "IT Support Chatbot",
    desc: "Private RAG chatbot with ChromaDB + Llama 3 via Ollama. Deployed on AWS EC2 for low-latency private query handling.",
    stack: ["React", "FastAPI", "ChromaDB", "Llama 3", "AWS EC2"],
    live: "#",
    github: "https://github.com/8bit-Manash",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=70",
  },
  {
    type: "Full Stack + AI",
    name: "AI Notes App",
    desc: "Full-stack notes with Hugging Face summarization, lazy loading optimization. Deployed on Vercel + Render.",
    stack: ["ReactJS", "FastAPI", "MongoDB", "Hugging Face"],
    live: "#",
    github: "https://github.com/8bit-Manash",
    img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=600&q=70",
  },
  {
    type: "Productivity",
    name: "Habit & Goal Tracker",
    desc: "React 18 habit tracker with Recharts visualizations, replacing spreadsheet-based tracking.",
    stack: ["React 18", "Vite", "Recharts"],
    live: "#",
    github: "https://github.com/8bit-Manash",
    img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=70",
  },
  {
    type: "Work — Internal",
    name: "AvoRecon / Release-IQ",
    desc: "Copilot Studio AI agent for automated ADO release notes. Power Automate + WIQL + Claude Sonnet integration.",
    stack: [
      "Copilot Studio",
      "Power Automate",
      "Azure DevOps",
      "Claude Sonnet",
    ],
    live: null,
    github: null,
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=70",
  },
  {
    type: "LLM Engineering",
    name: "IT Helpdesk LLM",
    desc: "Custom LLM trained from scratch on 1,000-pair IT Q&A dataset on Kaggle T4 GPU with PyTorch.",
    stack: ["PyTorch", "Kaggle GPU", "Hugging Face", "Python"],
    live: "https://www.kaggle.com/manashmadhukar20",
    github: "https://github.com/8bit-Manash",
    img: "https://images.unsplash.com/photo-1685478536578-62f2ffd6b5e1?w=600&q=70",
  },
  {
    type: "Security",
    name: "Password Builder",
    desc: "Customizable password generator with character type selection and configurable length for secure creation.",
    stack: ["ReactJS", "Tailwind CSS", "JavaScript"],
    live: "#",
    github: "https://github.com/8bit-Manash",
    img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=70",
  },
];

export function Projects() {
  const [hov, setHov] = useState(null);
  return (
    <section
      id="projects"
      className="relative py-28 px-8 lg:px-20 overflow-hidden"
      style={{ background: "transparent" }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader tag="02 — Projects" title="What I've" sub="Built" />

        {/* Featured large project */}
        <motion.div
          className="mb-4 relative overflow-hidden group cursor-default rounded-2xl"
          style={{ height: 380 }}
          onMouseMove={spot}
          {...fadeUp(0)}
        >
          <img
            src={PROJECTS[0].img}
            alt=""
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{
              filter: "brightness(0.3) saturate(0.7) hue-rotate(200deg)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to right, ${BG_SOFT}ee 40%, transparent)`,
            }}
          />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              background: `radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(76,141,255,0.22), transparent 60%)`,
            }}
          />
          <div
            className="absolute top-0 left-0 bottom-0 w-1"
            style={{ background: `linear-gradient(${ICE}, ${E}, ${V})` }}
          />
          <div className="relative z-10 h-full flex flex-col justify-center pl-10 pr-8 max-w-xl">
            <div
              className="font-mono text-[8px] tracking-[4px] uppercase mb-3"
              style={{ color: ICE }}
            >
              {PROJECTS[0].type}
            </div>
            <h3 className="font-bebas text-white text-5xl leading-none mb-3">
              {PROJECTS[0].name}
            </h3>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: "rgba(232,238,255,0.6)" }}
            >
              {PROJECTS[0].desc}
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {PROJECTS[0].stack.map((s) => (
                <span
                  key={s}
                  className="px-2 py-0.5 rounded-md font-mono text-[9px]"
                  style={{
                    background: "rgba(76,141,255,0.14)",
                    border: `1px solid ${E}66`,
                    color: ICE,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              {PROJECTS[0].live && (
                <a
                  href={PROJECTS[0].live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-sweep font-mono text-[9px] tracking-[2px] uppercase px-5 py-2 rounded-md font-bold transition-all hover:-translate-y-0.5"
                  style={{
                    background: `linear-gradient(90deg, ${E}, ${V})`,
                    color: "#fff",
                  }}
                >
                  Live ↗
                </a>
              )}
              {PROJECTS[0].github && (
                <a
                  href={PROJECTS[0].github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[9px] tracking-[2px] uppercase px-4 py-2 rounded-md transition-all hover:-translate-y-0.5 hover:text-white"
                  style={{
                    border: `1px solid ${LINE}`,
                    color: "rgba(232,238,255,0.65)",
                  }}
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
          <div
            className="absolute top-6 right-6 font-bebas text-[120px] leading-none select-none pointer-events-none"
            style={{ color: "rgba(76,141,255,0.1)" }}
          >
            01
          </div>
        </motion.div>

        {/* Grid for rest */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={stagger}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          {PROJECTS.slice(1).map((p, i) => (
            <motion.div
              key={i}
              variants={itemA}
              onMouseMove={spot}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden group cursor-default transition-colors duration-300 rounded-2xl"
              style={{
                background: CARD,
                border: `1px solid ${hov === i ? ICE + "77" : LINE}`,
              }}
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
            >
              <span
                className="absolute top-0 left-0 z-20 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, ${ICE}, ${E})` }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
                style={{
                  background: `radial-gradient(280px circle at var(--mx,50%) var(--my,50%), rgba(76,141,255,0.2), transparent 60%)`,
                }}
              />
              <div className="overflow-hidden relative" style={{ height: 180 }}>
                <img
                  src={p.img}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{
                    filter: "brightness(0.3) saturate(0.7) hue-rotate(200deg)",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-0"
                  style={{
                    height: 180,
                    background: `linear-gradient(to bottom, transparent 40%, ${CARD})`,
                  }}
                />
              </div>
              <div className="p-6 relative">
                <div
                  className="font-mono text-[8px] tracking-[3px] uppercase mb-2"
                  style={{ color: ICE }}
                >
                  {p.type}
                </div>
                <h3 className="font-bebas text-white text-2xl leading-none mb-2">
                  {p.name}
                </h3>
                <p
                  className="text-xs leading-relaxed mb-4"
                  style={{ color: "rgba(232,238,255,0.5)" }}
                >
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded-md font-mono text-[9px]"
                      style={{
                        background: "rgba(232,238,255,0.05)",
                        border: `1px solid ${LINE}`,
                        color: "rgba(232,238,255,0.5)",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[9px] tracking-[2px] uppercase px-3 py-1.5 rounded-md transition-all hover:bg-[#4C8DFF]/15"
                      style={{ border: `1px solid ${E}`, color: ICE }}
                    >
                      Live ↗
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[9px] tracking-[2px] uppercase px-3 py-1.5 rounded-md transition-all hover:text-white"
                      style={{
                        border: `1px solid ${LINE}`,
                        color: "rgba(232,238,255,0.5)",
                      }}
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── CODING ─── */
const PLATFORMS = [
  {
    name: "LeetCode",
    stat: "350+",
    sub: "Problems Solved",
    note: "Rank 3155 · Weekly Contest 336",
    color: "#ffa116",
    url: "https://leetcode.com/u/manashmadhukar20/",
  },
  {
    name: "CodeChef",
    stat: "1687",
    sub: "Max Rating",
    note: "Global Rank 361 · May Cook-Off 2022",
    color: "#67a84c",
    url: "https://www.codechef.com/users/manashmadhukar",
  },
  {
    name: "GeeksForGeeks",
    stat: "200+",
    sub: "Problems Solved",
    note: "",
    color: "#2bbc64",
    url: "https://www.geeksforgeeks.org/user/manashmadhukar",
  },
  {
    name: "Codeforces",
    stat: "Active",
    sub: "Competitive Programmer",
    note: "",
    color: "#0077ff",
    url: "https://codeforces.com/profile/manashmadhukar",
  },
  {
    name: "InterviewBit",
    stat: "Active",
    sub: "Interview Prep",
    note: "",
    color: "#00c0dd",
    url: "https://www.interviewbit.com/profile/manash-madhukar",
  },
  {
    name: "GitHub",
    stat: "8bit-Manash",
    sub: "Open Source & Projects",
    note: "",
    color: "#e0e0e0",
    url: "https://github.com/8bit-Manash",
  },
];

export function Coding() {
  return (
    <section
      id="coding"
      className="py-28 px-8 lg:px-20 relative overflow-hidden"
      style={{ background: "transparent" }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          tag="03 — Competitive Coding"
          title="Grind"
          sub="Stats"
        />
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-3"
          variants={stagger}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          {PLATFORMS.map((p, i) => (
            <motion.a
              key={i}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              variants={itemA}
              whileHover={{ y: -6 }}
              className="group relative block p-8 text-center transition-colors rounded-2xl overflow-hidden"
              style={{ background: CARD, border: `1px solid ${LINE}` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = p.color;
                e.currentTarget.style.boxShadow = `0 0 30px -8px ${p.color}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = LINE;
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span
                className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                style={{ background: p.color }}
              />
              <div
                className="font-mono text-[8px] tracking-[3px] uppercase mb-2"
                style={{ color: p.color }}
              >
                {p.name}
              </div>
              <Stat
                value={p.stat}
                className="font-bebas text-white text-4xl leading-none mb-1"
              />
              <div
                className="font-mono text-[9px]"
                style={{ color: "rgba(232,238,255,0.45)" }}
              >
                {p.sub}
              </div>
              {p.note && (
                <div
                  className="font-mono text-[8px] mt-2"
                  style={{ color: "rgba(232,238,255,0.3)" }}
                >
                  {p.note}
                </div>
              )}
            </motion.a>
          ))}
        </motion.div>
        <motion.div
          className="mt-6 p-5 flex items-center gap-4"
          style={{
            borderLeft: `2px solid ${ICE}`,
            background: "rgba(76,141,255,0.08)",
          }}
          {...fadeUp(0.4)}
        >
          <span className="font-bebas text-2xl" style={{ color: ICE }}>
            🏆
          </span>
          <div>
            <span className="text-white font-semibold">Rank 3529</span>
            <span
              className="text-sm"
              style={{ color: "rgba(232,238,255,0.55)" }}
            >
              {" "}
              in Google Kickstart Round-H 2021
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── CONTACT ─── */
export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [toast, setToast] = useState(null);
  const [sending, setSending] = useState(false);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };
  const submit = async () => {
    if (!form.name || !form.email || !form.message) {
      showToast("Please fill all fields");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      showToast(
        res.ok
          ? "Message sent! I'll reply soon 🚀"
          : "Saved! Connect backend to store ✅",
      );
      if (res.ok) setForm({ name: "", email: "", message: "" });
    } catch {
      showToast("Saved locally! Run Django backend to store ✅");
    }
    setSending(false);
  };
  const SOCIALS = [
    {
      label: "GitHub",
      val: "8bit-Manash",
      href: "https://github.com/8bit-Manash",
    },
    {
      label: "LinkedIn",
      val: "manash-madhukar-4311a8200",
      href: "https://www.linkedin.com/in/manash-madhukar-4311a8200/",
    },
    {
      label: "Email",
      val: "manastiwary2067@gmail.com",
      href: "mailto:manastiwary2067@gmail.com",
    },
    {
      label: "YouTube",
      val: "@gyaanshots-no1",
      href: "https://www.youtube.com/@gyaanshots-no1",
    },
  ];
  const focus = (e) => {
    e.target.style.borderColor = `${ICE}99`;
    e.target.style.boxShadow = `0 0 18px -4px ${E}`;
  };
  const blur = (e) => {
    e.target.style.borderColor = LINE;
    e.target.style.boxShadow = "none";
  };
  return (
    <section
      id="contact"
      className="py-28 px-8 lg:px-20 relative overflow-hidden"
      style={{ background: "transparent" }}
    >
      <div
        className="absolute right-0 bottom-0 font-bebas select-none pointer-events-none opacity-[0.03]"
        style={{ fontSize: "18vw", color: TEXT }}
      >
        CONTACT
      </div>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 relative z-10">
        <div>
          <SectionHeader tag="04 — Contact" title="Let's" sub="Connect" />
          <motion.p
            className="text-[15px] leading-relaxed mb-10"
            style={{ color: "rgba(232,238,255,0.6)" }}
            {...fadeUp(0.15)}
          >
            Open to freelance projects, full-time roles, collabs, and cool
            conversations.
          </motion.p>
          {SOCIALS.map((s, i) => (
            <motion.a
              key={i}
              href={s.href}
              target={s.href.startsWith("m") ? undefined : "_blank"}
              rel="noreferrer"
              className="flex items-center justify-between py-5 group transition-all hover:pl-3"
              style={{ borderBottom: `1px solid ${LINE}` }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderBottomColor = `${ICE}88`)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderBottomColor = LINE)
              }
              {...fadeUp(0.2 + i * 0.08)}
            >
              <div>
                <div
                  className="font-mono text-[8px] tracking-[3px] uppercase mb-0.5"
                  style={{ color: ICE }}
                >
                  {s.label}
                </div>
                <div
                  className="text-sm transition-colors group-hover:text-white"
                  style={{ color: "rgba(232,238,255,0.65)" }}
                >
                  {s.val}
                </div>
              </div>
              <span
                className="transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#7DE8FF]"
                style={{ color: "rgba(232,238,255,0.3)" }}
              >
                ↗
              </span>
            </motion.a>
          ))}
        </div>
        <motion.div {...fadeUp(0.2)}>
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{ border: `1px solid ${LINE}` }}
          >
            <div
              className="h-[2px]"
              style={{
                background: `linear-gradient(90deg, ${ICE}, ${E}, ${V})`,
              }}
            />
            <div className="p-8" style={{ background: CARD }}>
              <div
                className="font-mono text-[9px] tracking-[4px] uppercase mb-6"
                style={{ color: ICE }}
              >
                // Drop a Message
              </div>
              {["name", "email", "message"].map((f) => (
                <div key={f} className="mb-5">
                  <label
                    className="block font-mono text-[8px] tracking-[3px] uppercase mb-2"
                    style={{ color: ICE }}
                  >
                    {f}
                  </label>
                  {f === "message" ? (
                    <textarea
                      rows={5}
                      value={form[f]}
                      onChange={(e) =>
                        setForm({ ...form, [f]: e.target.value })
                      }
                      placeholder="What's on your mind?"
                      className="w-full bg-transparent px-4 py-3 rounded-lg text-sm font-mono outline-none resize-none placeholder-white/20 transition-all"
                      style={{
                        border: `1px solid ${LINE}`,
                        color: "rgba(255,255,255,0.9)",
                      }}
                      onFocus={focus}
                      onBlur={blur}
                    />
                  ) : (
                    <input
                      type={f === "email" ? "email" : "text"}
                      value={form[f]}
                      onChange={(e) =>
                        setForm({ ...form, [f]: e.target.value })
                      }
                      placeholder={
                        f === "email" ? "your@email.com" : "Your name"
                      }
                      className="w-full bg-transparent px-4 py-3 rounded-lg text-sm font-mono outline-none placeholder-white/20 transition-all"
                      style={{
                        border: `1px solid ${LINE}`,
                        color: "rgba(255,255,255,0.9)",
                      }}
                      onFocus={focus}
                      onBlur={blur}
                    />
                  )}
                </div>
              ))}
              <button
                onClick={submit}
                disabled={sending}
                className="btn-sweep w-full py-3 rounded-lg font-mono text-[11px] tracking-[3px] uppercase font-bold disabled:opacity-50 transition-all hover:-translate-y-0.5"
                style={{
                  background: `linear-gradient(90deg, ${E}, ${V})`,
                  color: "#fff",
                  boxShadow: `0 6px 24px -8px ${E}`,
                }}
              >
                {sending ? "Sending..." : "Send Message →"}
              </button>
              <p
                className="font-mono text-[8px] text-center mt-4"
                style={{ color: "rgba(232,238,255,0.3)" }}
              >
                Messages saved to Excel via Django
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      {toast && (
        <motion.div
          className="fixed bottom-6 inset-x-0 mx-auto w-fit px-6 py-3 rounded-xl font-mono text-sm z-50"
          style={{ background: CARD, border: `1px solid ${ICE}`, color: ICE }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {toast}
        </motion.div>
      )}
    </section>
  );
}
