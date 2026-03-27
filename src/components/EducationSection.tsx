import { motion } from "framer-motion";
import { GraduationCap, CalendarRange, Building2, CheckCircle2, Sparkles } from "lucide-react";

const education = [
  {
    degree: "Análise e Desenvolvimento de Sistemas",
    institution: "Universidade Paulista (UNIP)",
    period: "2023 - 2025",
    status: "Concluído",
    description: "Curso Superior de Tecnologia (CST) focado em desenvolvimento de software, banco de dados, engenharia de software e metodologias ágeis.",
  },
];

const EducationSection = () => {
  return (
    <section id="formacao" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-10 left-8 w-44 h-44 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title mb-3"
        >
          <span className="text-primary">//</span> Formação Acadêmica
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-subtitle"
        >
          Base sólida em engenharia de software, banco de dados e práticas de desenvolvimento moderno.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-2.5 mb-10"
        >
          <span className="px-3 py-1 rounded-full border border-border bg-card/70 text-xs font-heading text-muted-foreground">
            Tecnólogo (CST)
          </span>
          <span className="px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-xs font-heading text-primary inline-flex items-center gap-1.5">
            <Sparkles size={12} />
            Conclusão recente
          </span>
        </motion.div>

        <div className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="p-6 surface-card surface-card-hover group"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:glow-box transition-shadow">
                    <GraduationCap className="text-primary" size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading text-lg md:text-xl font-semibold mb-1">{edu.degree}</h3>
                    <p className="text-primary font-heading text-sm mb-1 inline-flex items-center gap-1.5">
                      <Building2 size={14} />
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 text-xs font-heading rounded-md inline-flex items-center gap-1.5 ${
                    edu.status === "Concluído"
                      ? "bg-emerald-500/12 text-emerald-400 border border-emerald-500/30"
                      : "bg-primary/10 text-primary border border-primary/20"
                  }`}
                >
                  <CheckCircle2 size={13} />
                  {edu.status}
                </span>
              </div>

              <div className="pl-16 md:pl-16">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="flex items-center gap-1.5 text-muted-foreground text-xs px-2.5 py-1 rounded-md border border-border bg-background/60">
                    <CalendarRange size={13} />
                    {edu.period}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">{edu.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
