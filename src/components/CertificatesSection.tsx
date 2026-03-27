import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Award, Clock, CalendarRange, BadgeCheck, ExternalLink, Sparkles } from "lucide-react";

const certificates = [
  {
    title: "NLW Unite - ReactJS",
    issuer: "Rocketseat",
    date: "Abril 2024",
    hours: "5h",
    description: "Desenvolvimento de aplicação front-end em ReactJS com TypeScript, Vite, TailwindCSS e consumo de API Node.js.",
    file: "/certificates/Certificado_NLW_Unite_Reactjs.pdf",
    verify: "https://app.rocketseat.com.br/certificates",
  },
  {
    title: "Discover",
    issuer: "Rocketseat",
    date: "Outubro 2023",
    hours: "12h",
    description: "Fundamentos da programação web: HTML, CSS, JavaScript, Git e GitHub.",
    file: "/certificates/Certificado_Discover.pdf",
    verify: "https://app.rocketseat.com.br/certificates",
  },
  {
    title: "Conectar",
    issuer: "Rocketseat",
    date: "Fevereiro 2023",
    hours: "3h",
    description: "Introdução à programação, funcionamento de computadores e da internet.",
    file: "/certificates/Certificado_Conectar.pdf",
    verify: "https://app.rocketseat.com.br/certificates",
  },
];

const CertificatesSection = () => {
  return (
    <section id="certificados" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-12 right-8 w-48 h-48 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          <span className="text-primary">//</span> Certificados
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-subtitle"
        >
          Cursos e formações complementares.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-2.5 mb-10"
        >
          <span className="px-3 py-1 rounded-full border border-border bg-card/70 text-xs font-heading text-muted-foreground">
            3 certificados concluídos
          </span>
          <span className="px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-xs font-heading text-primary inline-flex items-center gap-1.5">
            <Sparkles size={12} />
            Trilhas práticas Rocketseat
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative isolate p-6 surface-card surface-card-hover group flex flex-col overflow-hidden"
            >
              <span className="absolute top-0 right-0 w-24 h-24 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="mb-4 rounded-lg overflow-hidden border border-border bg-background/60 text-left hover:border-primary/40 transition-colors"
                    aria-label={`Abrir certificado ${cert.title} em tamanho maior`}
                  >
                    <iframe
                      src={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0`}
                      title={`Prévia do certificado ${cert.title}`}
                      className="w-full h-44 pointer-events-none"
                    />
                    <div className="px-3 py-2 flex items-center justify-between gap-2">
                      <span className="text-xs text-muted-foreground font-heading">
                        Clique para ampliar
                      </span>
                      <span className="text-[11px] font-heading text-primary/90">#{i + 1}</span>
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent className="w-[96vw] max-w-5xl p-3 sm:p-4">
                  <DialogHeader>
                    <DialogTitle>{cert.title}</DialogTitle>
                    <DialogDescription>{cert.issuer}</DialogDescription>
                  </DialogHeader>
                  <iframe
                    src={`${cert.file}#toolbar=1&navpanes=0`}
                    title={`Visualização ampliada do certificado ${cert.title}`}
                    className="w-full h-[78vh] rounded-md border border-border bg-background"
                  />
                  <a
                    href={cert.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-heading text-primary hover:underline"
                  >
                    <ExternalLink size={14} />
                    Validar certificado no emissor
                  </a>
                </DialogContent>
              </Dialog>

              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:glow-box transition-shadow">
                  <Award className="text-primary" size={20} />
                </div>
                <div>
                  <h3 className="font-heading text-base font-semibold leading-snug">{cert.title}</h3>
                  <p className="text-primary text-xs font-heading inline-flex items-center gap-1.5 mt-0.5">
                    <BadgeCheck size={13} />
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                {cert.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <CalendarRange size={12} />
                  {cert.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {cert.hours}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
