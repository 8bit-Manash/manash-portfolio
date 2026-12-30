import { useEffect, useRef } from "react";

// Shonen "aura" background: rising energy embers, random lightning strikes (with flash), cursor spark trail.
const COLORS = ["125,232,255", "76,141,255", "124,92,255"];

function bolt(w, h) {
  let x = w * (0.1 + Math.random() * 0.8),
    y = 0;
  const pts = [[x, y]],
    endY = h * (0.35 + Math.random() * 0.5),
    forks = [];
  while (y < endY) {
    y += 14 + Math.random() * 26;
    x += (Math.random() - 0.5) * 60;
    pts.push([x, y]);
    if (Math.random() < 0.18) {
      const f = [[x, y]];
      let fx = x,
        fy = y;
      for (let k = 0; k < 4; k++) {
        fy += 12 + Math.random() * 18;
        fx += (Math.random() - 0.3) * 50;
        f.push([fx, fy]);
      }
      forks.push(f);
    }
  }
  return { paths: [pts, ...forks], t0: performance.now() };
}

export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current,
      ctx = cv.getContext("2d");
    let w,
      h,
      raf,
      embers = [],
      sparks = [],
      strike = null,
      nextStrike = performance.now() + 3500;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const ember = (init) => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 10,
      r: 0.8 + Math.random() * 2,
      vy: 0.25 + Math.random() * 0.8,
      ph: Math.random() * 6.28,
      c: COLORS[(Math.random() * 3) | 0],
    });
    const resize = () => {
      w = cv.width = innerWidth;
      h = cv.height = innerHeight;
      embers = Array.from(
        { length: Math.min(80, Math.floor((w * h) / 16000)) },
        () => ember(true),
      );
    };
    const move = (e) => {
      document.documentElement.style.setProperty("--cx", e.clientX + "px");
      document.documentElement.style.setProperty("--cy", e.clientY + "px");
      if (reduce) return;
      for (let i = 0; i < 2; i++)
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.6,
          vy: (Math.random() - 0.5) * 1.6 - 0.4,
          life: 1,
        });
    };
    const drawPath = (pts, width, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const e of embers) {
        if (!reduce) {
          e.y -= e.vy;
          e.x += Math.sin(t / 900 + e.ph) * 0.35;
          if (e.y < -10) Object.assign(e, ember(false));
        }
        const a = 0.35 + 0.5 * Math.abs(Math.sin(t / 700 + e.ph));
        ctx.fillStyle = `rgba(${e.c},${a * 0.18})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 3.2, 0, 6.283);
        ctx.fill();
        ctx.fillStyle = `rgba(${e.c},${a})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, 6.283);
        ctx.fill();
      }

      sparks = sparks.filter((s) => s.life > 0);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.03;
        ctx.fillStyle = `rgba(125,232,255,${s.life})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.6 * s.life + 0.4, 0, 6.283);
        ctx.fill();
      }

      if (!reduce) {
        if (!strike && t > nextStrike) {
          strike = bolt(w, h);
          nextStrike = t + 6000 + Math.random() * 5000;
        }
        if (strike) {
          const age = t - strike.t0,
            life = 420;
          if (age > life) strike = null;
          else {
            const flick =
              age < 140
                ? 1
                : (Math.sin(age / 18) > 0 ? 0.9 : 0.35) * (1 - age / life);
            if (age < 90) {
              ctx.fillStyle = `rgba(150,190,255,${0.1 * (1 - age / 90)})`;
              ctx.fillRect(0, 0, w, h);
            }
            for (const p of strike.paths) {
              drawPath(p, 9, `rgba(76,141,255,${0.12 * flick})`);
              drawPath(p, 3.5, `rgba(125,232,255,${0.5 * flick})`);
              drawPath(p, 1.2, `rgba(255,255,255,${0.95 * flick})`);
            }
          }
        }
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(draw);
    };
    resize();
    raf = requestAnimationFrame(draw);
    addEventListener("resize", resize);
    addEventListener("mousemove", move);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="grid-bg absolute inset-0" />
      <div
        className="absolute rounded-full animate-blob-slow"
        style={{
          width: 560,
          height: 560,
          top: -180,
          left: -140,
          filter: "blur(110px)",
          opacity: 0.4,
          background: "radial-gradient(circle,#4C8DFF,transparent 70%)",
        }}
      />
      <div
        className="absolute rounded-full animate-blob-slower"
        style={{
          width: 500,
          height: 500,
          top: 120,
          right: -160,
          filter: "blur(110px)",
          opacity: 0.32,
          background: "radial-gradient(circle,#7C5CFF,transparent 70%)",
        }}
      />
      <div
        className="absolute rounded-full animate-blob"
        style={{
          width: 420,
          height: 420,
          bottom: -160,
          left: "30%",
          filter: "blur(110px)",
          opacity: 0.2,
          background: "radial-gradient(circle,#FF3B5C,transparent 70%)",
        }}
      />
      <canvas ref={ref} className="absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(520px circle at var(--cx) var(--cy), rgba(76,141,255,.10), transparent 60%)",
        }}
      />
    </div>
  );
}
