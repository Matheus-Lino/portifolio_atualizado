import { motion } from "framer-motion";
import { Mail, MessageCircle, Loader2, Clock3, ShieldCheck, Sparkles, Github, Linkedin, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const { toast } = useToast();

  const whatsappNumber = "5519991668445";
  const maxMessageLength = 800;

  const isEmailValid = (value: string) => /\S+@\S+\.\S+/.test(value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }

    if (!isEmailValid(email)) {
      toast({ title: "Informe um email valido", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: { name, email, message },
      });
      if (error) throw error;
      toast({ title: "Mensagem enviada com sucesso! ✉️" });
      setName("");
      setEmail("");
      setMessage("");
      setSentSuccess(true);
      setTimeout(() => setSentSuccess(false), 2200);
    } catch (err: any) {
      toast({ title: "Erro ao enviar mensagem", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      name ? `Olá Matheus! Meu nome é ${name}. ${message}` : message || "Olá Matheus!"
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="contato" className="section-padding bg-card/50 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-10 left-8 w-44 h-44 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-8 w-52 h-52 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          <span className="text-primary">//</span> Contato
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-subtitle"
        >
          Tem um projeto em mente? Vamos conversar!
        </motion.p>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-8 items-start">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 p-6 md:p-7 rounded-2xl border border-border bg-background/75 shadow-[0_24px_55px_-40px_rgba(0,0,0,0.5)]"
          >
              <div className="grid md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-heading text-muted-foreground mb-1.5">Nome</span>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-body text-sm"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-heading text-muted-foreground mb-1.5">Email</span>
                  <input
                    type="email"
                    placeholder="voce@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-body text-sm"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-heading text-muted-foreground mb-1.5">Mensagem</span>
                <textarea
                  placeholder="Conte um pouco sobre o projeto, objetivo e prazo..."
                  rows={6}
                  value={message}
                  maxLength={maxMessageLength}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-body text-sm resize-none"
                />
              </label>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Prefere? Pode chamar direto no WhatsApp.</span>
                <span>{message.length}/{maxMessageLength}</span>
              </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-heading text-sm font-semibold transition-all glow-box disabled:opacity-50 ${
                  sentSuccess
                    ? "bg-emerald-500 text-white"
                    : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : sentSuccess ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <Mail size={18} />
                )}
                {sentSuccess ? "Enviado com sucesso" : "Enviar por Email"}
              </button>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-green-500/45 text-green-400 font-heading text-sm font-semibold hover:bg-green-500/10 transition-colors"
              >
                <MessageCircle size={18} />
                WhatsApp
              </button>
            </div>
          </motion.form>

          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-6 md:p-7 rounded-2xl border border-border bg-background/65 space-y-5"
          >
            <h3 className="font-heading text-lg font-semibold">Por que falar comigo?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Posso te ajudar com interfaces modernas, integração com APIs e evolução de produtos web com foco em resultado.
            </p>

            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://www.linkedin.com/in/matheuslinodev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-border bg-background/70 text-sm font-heading text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Matheus-Lino"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-border bg-background/70 text-sm font-heading text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                <Github size={15} />
                GitHub
              </a>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock3 size={16} className="text-primary" />
                </span>
                <span>Retorno rápido em até 24 horas.</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <ShieldCheck size={16} className="text-primary" />
                </span>
                <span>Comunicação clara e alinhamento de escopo.</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Sparkles size={16} className="text-primary" />
                </span>
                <span>Foco em UX, performance e manutenção.</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
