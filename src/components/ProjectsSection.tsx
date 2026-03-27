import { motion } from "framer-motion";
import {
  Github,
  Package,
  Users,
  Car,
  Coins,
  BarChart3,
  Lock,
  ShoppingBag,
  Search,
  Smartphone,
  GalleryHorizontal,
} from "lucide-react";
import autoflowDashboard from "@/assets/autoflow-dashboard.png";
import outletScreenshot from "@/assets/outlet-screenshot.png";

const techIconByName: Record<string, string> = {
  React: "https://skillicons.dev/icons?i=react",
  TypeScript: "https://skillicons.dev/icons?i=ts",
  Python: "https://skillicons.dev/icons?i=python",
  Flask: "https://skillicons.dev/icons?i=flask",
  "Tailwind CSS": "https://skillicons.dev/icons?i=tailwind",
};

const featuredProjects = [
  {
    title: "AutoFlow UI",
    description:
      "Sistema completo de gestão (ERP SaaS) para oficinas mecânicas e prestadores de serviço automotivo. Inclui gestão de ordens de serviço, clientes, veículos, controle financeiro com dashboards interativos, autenticação segura e configurações de empresa. Backend em Python/Flask e frontend em React/TypeScript.",
    features: [
      { icon: Package, label: "Gestão de Ordens de Serviço" },
      { icon: Users, label: "Cadastro e histórico de clientes" },
      { icon: Car, label: "Registro de veículos e manutenção" },
      { icon: Coins, label: "Controle financeiro e faturamento" },
      { icon: BarChart3, label: "Dashboard com métricas em tempo real" },
      { icon: Lock, label: "Sistema de login com controle de acesso" },
    ],
    techs: ["React", "TypeScript", "Python", "Flask", "Tailwind CSS"],
    github: "https://github.com/Matheus-Lino/autoflow-ui",
    image: autoflowDashboard,
  },
  {
    title: "Outlet Machado",
    description:
      "Plataforma de e-commerce outlet com catálogo de produtos, sistema de busca, filtros por categorias e marcas, carrossel de destaques e interface responsiva com design moderno.",
    features: [
      { icon: ShoppingBag, label: "Catálogo de produtos" },
      { icon: Search, label: "Busca e filtros avançados" },
      { icon: Smartphone, label: "Design responsivo" },
      { icon: GalleryHorizontal, label: "Carrossel de destaques" },
    ],
    techs: ["TypeScript", "React"],
    github: "https://github.com/Matheus-Lino/Projeto-outlet",
    image: outletScreenshot,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projetos" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-8 left-8 w-44 h-44 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-56 h-56 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title mb-3"
        >
          <span className="text-primary">//</span> Projetos
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-subtitle"
        >
          Principais projetos e contribuições ao longo da minha trajetória.
        </motion.p>

        {/* Featured Projects */}
        <div className="space-y-8 mb-10">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="relative isolate overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card/90 to-background shadow-[0_28px_70px_-42px_rgba(0,0,0,0.55)] hover:border-primary/45 hover:-translate-y-1 transition-all duration-500"
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-14 -right-14 w-40 h-40 rounded-full bg-primary/15 blur-3xl" />
                <div className="absolute -bottom-14 -left-14 w-44 h-44 rounded-full bg-primary/10 blur-3xl" />
              </div>

              <div className="relative z-10 grid lg:grid-cols-12 gap-0">
                <div
                  className={`relative overflow-hidden min-h-[230px] lg:min-h-full bg-background/65 ${
                    idx % 2 === 0 ? "lg:col-span-5" : "lg:col-span-5 lg:order-2"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain object-center p-2 md:p-3 transition-transform duration-700 hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full border border-primary/30 bg-background/65 backdrop-blur font-heading text-xs text-primary">
                    Projeto {idx + 1}
                  </span>
                </div>

                <div
                  className={`p-6 md:p-7 flex flex-col ${
                    idx % 2 === 0 ? "lg:col-span-7" : "lg:col-span-7 lg:order-1"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-heading text-2xl font-bold mb-1">{project.title}</h3>
                      <p className="text-xs font-heading text-primary/90 tracking-wide uppercase">
                        Case de produto
                      </p>
                    </div>

                    <span className="text-5xl font-heading text-primary/15 leading-none">0{idx + 1}</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/80 bg-background/70 text-foreground hover:border-primary/40 hover:bg-background transition-all text-xs font-heading"
                    aria-label={`Abrir repositório ${project.title} no GitHub`}
                  >
                    <Github size={18} />
                    Ver repositório
                  </a>
                </div>

                  <p className="text-muted-foreground text-sm md:text-[0.95rem] leading-relaxed mb-5">
                  {project.description}
                  </p>

                  {project.features && (
                    <div className="grid sm:grid-cols-2 gap-2.5 mb-5">
                      {project.features.map((feature) => (
                        <span
                          key={feature.label}
                          className="text-xs text-muted-foreground font-heading inline-flex items-start gap-1.5 px-2.5 py-2 rounded-md border border-border/70 bg-background/50"
                        >
                          <feature.icon className="w-3.5 h-3.5 mt-0.5 text-muted-foreground/70 shrink-0" />
                          {feature.label}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap items-start gap-4 pt-2">
                    {project.techs.map((tech) => (
                      <div
                        key={tech}
                        className="flex flex-col items-center gap-1.5"
                      >
                        <img
                          src={techIconByName[tech]}
                          alt={tech}
                          title={tech}
                          loading="lazy"
                          className="w-7 h-7"
                        />
                        <span className="text-[11px] font-heading text-muted-foreground text-center">
                          {tech}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <a
            href="https://github.com/Matheus-Lino?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/35 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent text-foreground font-heading text-sm font-semibold tracking-wide hover:border-primary/55 hover:from-primary/25 transition-colors"
          >
            <Github size={18} />
            Ver demais repositórios no GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
