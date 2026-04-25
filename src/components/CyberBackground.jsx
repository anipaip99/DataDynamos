import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── Particle Canvas ────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas  = canvasRef.current;
    const ctx     = canvas.getContext("2d");
    let animFrame;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const PARTICLE_COUNT = 80;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x:      Math.random() * canvas.width,
      y:      Math.random() * canvas.height,
      vx:     (Math.random() - 0.5) * 0.4,
      vy:     (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.5 + 0.5,
      alpha:  Math.random() * 0.6 + 0.2,
    }));

    let scanY     = 0;
    let scanDir   = 1;
    const SCAN_SPEED = 1.2;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(34,211,238,${(1 - dist / 120) * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34,211,238,${p.alpha})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      scanY += SCAN_SPEED * scanDir;
      if (scanY > canvas.height) scanDir = -1;
      if (scanY < 0)             scanDir =  1;

      const laserGrad = ctx.createLinearGradient(0, scanY - 6, 0, scanY + 6);
      laserGrad.addColorStop(0,   "rgba(34,211,238,0)");
      laserGrad.addColorStop(0.5, "rgba(34,211,238,0.35)");
      laserGrad.addColorStop(1,   "rgba(34,211,238,0)");

      ctx.fillStyle = laserGrad;
      ctx.fillRect(0, scanY - 6, canvas.width, 12);

      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.strokeStyle = "rgba(34,211,238,0.7)";
      ctx.lineWidth   = 1;
      ctx.stroke();

      animFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ── Glowing text effect ────────────────────────────────────
export function GlowText({ children, className = "" }) {
  return (
    <motion.span
      className={`relative inline-block ${className}`}
      animate={{
        textShadow: [
          "0 0 10px rgba(34,211,238,0.3), 0 0 20px rgba(34,211,238,0.1)",
          "0 0 20px rgba(34,211,238,0.8), 0 0 40px rgba(34,211,238,0.4), 0 0 80px rgba(34,211,238,0.2)",
          "0 0 10px rgba(34,211,238,0.3), 0 0 20px rgba(34,211,238,0.1)",
        ],
      }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}

// ── Main Landing Hero ──────────────────────────────────────
export default function CyberBackground({ onGetStarted }) {
  const TAGS = ["DETECT.", "REDACT.", "PROTECT."];
  const [displayTag, setDisplayTag] = useState(TAGS[0]);

  // Clean, working state cycle
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % TAGS.length;
      setDisplayTag(TAGS[index]);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Backgrounds */}
      <ParticleCanvas />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(34,211,238,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.8) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(6,182,212,0.06) 0%, transparent 70%)" }} />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl">
        
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-300 text-xs font-mono tracking-widest uppercase">Privacy-First Document Scanner</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-4 leading-none">
          Sentinel<GlowText className="text-cyan-400">Docs</GlowText>
        </motion.h1>

        <div className="h-16 flex items-center justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.div 
              key={displayTag} 
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }} 
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} 
              exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} 
              transition={{ duration: 0.4 }} 
              className="text-3xl md:text-5xl font-black tracking-widest text-cyan-400 font-mono" 
              style={{ textShadow: "0 0 30px rgba(34,211,238,0.6), 0 0 60px rgba(34,211,238,0.3)" }}
            >
              {displayTag}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-slate-400 text-lg max-w-xl mb-10 leading-relaxed">
          AI-powered sensitive data detection for Indian documents. Aadhaar, PAN, Credit Cards — detected and redacted in seconds. <span className="text-cyan-500">Zero data retention.</span>
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex flex-col sm:flex-row gap-4">
          <motion.button onClick={onGetStarted} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="relative px-8 py-4 rounded-xl font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-[0_0_30px_rgba(34,211,238,0.4)] text-lg overflow-hidden group">
            <span className="relative z-10">Start Scanning →</span>
            <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full" animate={{ translateX: ["-100%", "200%"] }} transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }} />
          </motion.button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex gap-8 mt-14 text-center">
          {[{ value: "15+", label: "ID Types Detected" }, { value: "100%", label: "Local Processing" }, { value: "0ms", label: "Data Retained" }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.15 }}>
              <p className="text-2xl font-black text-cyan-400" style={{ textShadow: "0 0 20px rgba(34,211,238,0.5)" }}>{s.value}</p>
              <p className="text-slate-500 text-xs mt-1 uppercase tracking-widest font-medium">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </div>
  );
}