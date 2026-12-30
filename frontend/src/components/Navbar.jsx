import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Coding", path: "/coding" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[9999]"
        style={{
          scaleX: progress,
          background: "linear-gradient(90deg,#7DE8FF,#4C8DFF,#7C5CFF)",
        }}
      />

      {/* inset-x-4 + mx-auto centres the bar (no translate, so Framer's transform can't break it) */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 inset-x-4 mx-auto max-w-5xl z-[9990] glass rounded-full pl-6 pr-3 py-2 flex items-center justify-between"
        style={{ boxShadow: "0 10px 40px -10px rgba(76,141,255,.45)" }}
      >
        <NavLink
          to="/"
          className="font-bebas text-xl font-bold tracking-[3px] text-white"
        >
          MM<span className="text-[#7DE8FF]">.</span>DEV
        </NavLink>

        <ul className="hidden md:flex items-center gap-1 list-none">
          {LINKS.map(({ label, path }) => (
            <li key={label}>
              <NavLink
                to={path}
                end={path === "/"}
                className="relative block px-4 py-2 font-mono text-[11px] tracking-[2px] uppercase"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="pill"
                        className="absolute inset-0 rounded-full bg-[#4C8DFF]/15 border border-[#4C8DFF]/70"
                        style={{ boxShadow: "0 0 20px rgba(76,141,255,.5)" }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                    <span
                      className={`relative transition-colors ${isActive ? "text-[#7DE8FF]" : "text-white/70 hover:text-white"}`}
                    >
                      {label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <NavLink
          to="/contact"
          className="btn-sweep hidden md:block -skew-x-12 px-6 py-2.5 font-mono text-[11px] tracking-[2px] uppercase font-bold text-white bg-gradient-to-r from-[#4C8DFF] to-[#7C5CFF] shadow-[3px_3px_0_#FF3B5C] hover:-translate-y-0.5 transition-all"
        >
          <span className="block skew-x-12">Hire Me</span>
        </NavLink>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-[5px] p-3"
          aria-label="Menu"
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }}
            className="block w-5 h-[2px] bg-[#7DE8FF]"
          />
          <motion.span
            animate={{ opacity: open ? 0 : 1 }}
            className="block w-5 h-[2px] bg-[#7DE8FF]"
          />
          <motion.span
            animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }}
            className="block w-5 h-[2px] bg-[#7DE8FF]"
          />
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[9980] flex flex-col items-center justify-center gap-6 bg-[#05061C]/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {LINKS.map(({ label, path }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <NavLink
                  to={path}
                  end={path === "/"}
                  className={({ isActive }) =>
                    `font-bebas text-5xl font-bold tracking-widest ${isActive ? "grad-text" : "text-white/60"}`
                  }
                >
                  {label}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
