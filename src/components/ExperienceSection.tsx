import { motion } from "framer-motion";
import { Briefcase, CalendarRange, MapPin, Building2, CheckCircle2 } from "lucide-react";

const companyExperience = {
  role: "Desenvolvedor Front-End",
  company: "GRV Software",
  period: "Mai 2024 - Abr 2025",
  location: "Vinhedo, SP · Presencial",
  projects: [
    {
      title: "Projeto ERP + IoT e Dashboards",
      period: "Mai 2024 - Out 2024 · 6 meses",
      stack: "Vue.js · Nuxt.js · TypeScript · Pinia · DevExpress · WebSockets · SQL Server",
      tasks: [
        "Desenvolvi interfaces de ERP integrado a IoT com Vue.js, Nuxt.js e TypeScript.",
        "Implementei dashboards interativos para acompanhamento operacional com DevExpress e Syncfusion.",
        "Contribuí na comunicação em tempo real via WebSockets para atualização de dados críticos.",
        "Apoiei na organização do estado da aplicação com Pinia e em consultas SQL via SQL Server.",
      ],
    },
    {
      title: "Projeto ERP com Frappe",
      period: "Out 2024 - Abr 2025 · 7 meses",
      stack: "JavaScript · Frappe · Python · SQL Server · Syncfusion",
      tasks: [
        "Desenvolvi funcionalidades e fluxos de negócio no Frappe Framework com JavaScript e Python.",
        "Criei dashboards operacionais, incluindo visão semelhante a Kanban.",
        "Implementei dashboards com gráficos financeiros para monitoramento de indicadores.",
        "Contribuí em operações CRUD, relatórios e integrações com SQL Server e Syncfusion.",
      ],
    },
  ],
};

const ExperienceSection = () => {
  return (
    <section id="experiencia" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-10 right-8 w-48 h-48 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title mb-3"
        >
          <span className="text-primary">//</span> Experiência
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-subtitle"
        >
          Atuação na GRV Software em dois projetos distintos, com foco em ERP, IoT, dashboards e interfaces para decisão.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-2.5 mb-10"
        >
          <span className="px-3 py-1 rounded-full border border-border bg-card/70 text-xs font-heading text-muted-foreground">
            1 empresa
          </span>
          <span className="px-3 py-1 rounded-full border border-border bg-card/70 text-xs font-heading text-muted-foreground">
            2 projetos
          </span>
          <span className="px-3 py-1 rounded-full border border-border bg-card/70 text-xs font-heading text-muted-foreground">
            ERP + IoT + Dashboards
          </span>
          <span className="px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-xs font-heading text-primary">
            Front-end orientado a negócio
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="p-6 mb-6 surface-card"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Briefcase className="text-primary" size={18} />
                <h3 className="font-heading text-lg font-semibold">{companyExperience.role}</h3>
              </div>
              <p className="text-primary font-heading text-sm mb-1 inline-flex items-center gap-1.5">
                <Building2 size={14} />
                {companyExperience.company}
              </p>
            </div>

            <span className="px-2.5 py-1 rounded-md border border-border bg-background/65 text-[11px] font-heading text-muted-foreground">
              Experiência consolidada
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarRange size={13} />
              {companyExperience.period}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} />
              {companyExperience.location}
            </span>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {companyExperience.projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="p-6 surface-card surface-card-hover"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h4 className="font-heading text-base md:text-lg font-semibold">{project.title}</h4>
                <span className="px-2.5 py-1 rounded-md border border-border bg-background/65 text-[11px] font-heading text-muted-foreground shrink-0">
                  Projeto {i + 1}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarRange size={13} />
                  {project.period}
                </span>
              </div>

              <ul className="space-y-2 mb-4">
                {project.tasks.map((task) => (
                  <li key={task} className="text-sm text-secondary-foreground flex gap-2">
                    <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.stack.split(" · ").map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-heading rounded-md bg-background/70 text-primary border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
