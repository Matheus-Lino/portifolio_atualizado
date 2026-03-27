import { motion } from "framer-motion";
import { Code2, BarChart3, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Sistemas ERP",
    description: "Desenvolvimento de interfaces para sistemas ERP integrados a IoT com Vue.js, Nuxt.js e TypeScript.",
  },
  {
    icon: BarChart3,
    title: "Dashboards",
    description: "Criação de dashboards interativos que reduziram em ~30% o tempo de análise de dados operacionais.",
  },
  {
    icon: Zap,
    title: "Tempo Real",
    description: "Implementação de comunicação via WebSockets para atualização em tempo real de dados críticos.",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            <span className="text-primary">//</span> Sobre mim
          </h2>
          <p className="section-subtitle mb-12">
            Sou desenvolvedor <span className="text-primary font-semibold">Front-End júnior</span>, com experiência
            inicial em ambiente corporativo no desenvolvimento de interfaces para <span className="text-foreground font-semibold">sistemas ERP</span>,
            <span className="text-foreground font-semibold"> dashboards operacionais</span> e integrações com <span className="text-foreground font-semibold">IoT</span>.
            Tenho atuado com <span className="text-foreground font-semibold">Vue.js</span>, <span className="text-foreground font-semibold">Nuxt.js</span>,
            <span className="text-foreground font-semibold"> React</span> e <span className="text-foreground font-semibold">TypeScript</span>,
            sempre com foco em escrever código limpo, aprender com feedbacks e evoluir tecnicamente a cada entrega.
            Em projetos reais, já contribui com melhorias de usabilidade e visualização de dados, incluindo dashboards
            com <span className="text-foreground font-semibold">atualização em tempo real</span>. Meu objetivo é
            consolidar minha base como desenvolvedor, evoluir para <span className="text-primary font-semibold">full stack </span>
            e fortalecer o <span className="text-primary font-semibold">inglês</span> para participar de projetos e times globais.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="p-6 surface-card surface-card-hover group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-box transition-shadow">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
