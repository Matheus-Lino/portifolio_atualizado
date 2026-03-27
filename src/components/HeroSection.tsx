import { motion } from "framer-motion";
import { ChevronDown, Github, Linkedin, Download, Sparkles, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import matheuPhoto from "@/assets/matheus-photo.png";

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    if (displayed.length < text.length) {
      const timer = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1));
      }, 45);
      return () => clearTimeout(timer);
    }
  }, [displayed, text, started]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && started && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="text-primary"
        >
          |
        </motion.span>
      )}
    </span>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/30"
          style={{ left: `${15 + i * 18}%`, top: `${20 + i * 12}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/35 bg-primary/10 text-primary font-heading text-xs">
            <Sparkles size={12} />
            Disponível para novos projetos
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-card/70 text-muted-foreground font-heading text-xs">
            <CheckCircle2 size={12} className="text-primary" />
            Foco em UX, performance e escalabilidade
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="mb-8"
        >
          <div className="w-40 h-40 md:w-48 md:h-48 mx-auto rounded-full overflow-hidden border-2 border-primary/50 glow-box-strong relative">
            <img
              src={matheuPhoto}
              alt="Matheus Lino"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-heading text-primary text-sm md:text-base tracking-widest uppercase mb-4">
            &lt;Desenvolvedor Front-End /&gt;
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
        >
          Interfaces que aceleram
          <br />
          <span className="text-gradient">resultados reais.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="font-heading text-base md:text-lg mb-6"
        >
          <TypewriterText text="Olá, eu sou Matheus Lino" delay={900} />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto mb-8 font-body leading-relaxed"
        >
          Desenvolvedor Front-End com experiência em ERP, IoT e dashboards de operação.
          Crio experiências responsivas e performáticas que transformam dados complexos em decisões mais rápidas.
        </motion.p>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <a
            href="https://github.com/Matheus-Lino"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-border bg-card/70 text-muted-foreground hover:text-primary hover:border-primary/50 hover:glow-box transition-all duration-300"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/matheuslinodev/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-border bg-card/70 text-muted-foreground hover:text-primary hover:border-primary/50 hover:glow-box transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="/CV_-_MATHEUS_LINO.pdf"
            download
            className="flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-card/70 text-muted-foreground hover:text-primary hover:border-primary/50 hover:glow-box transition-all duration-300 font-heading text-sm"
          >
            <Download size={18} />
            Baixar CV
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.0 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#contato"
            className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-heading text-sm font-semibold tracking-wide hover:opacity-90 transition-all duration-300 glow-box hover:glow-box-strong"
          >
            Entre em contato
          </a>
          <a
            href="#sobre"
            className="px-8 py-3 rounded-xl border border-border bg-card/70 text-foreground font-heading text-sm font-semibold tracking-wide hover:border-primary hover:text-primary transition-all duration-300"
          >
            Saiba mais
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="text-muted-foreground" size={28} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
