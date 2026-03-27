import { Github, Linkedin } from "lucide-react";
import LocationSection from "./LocationSection";

const Footer = () => (
  <footer className="py-6 px-6 border-t border-border">
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
      <p className="text-muted-foreground text-sm font-body text-center md:text-left">
        © {new Date().getFullYear()} Matheus Lino. Feito com{" "}
        <span className="text-primary">♥</span>
      </p>

      <LocationSection />

      <div className="flex items-center justify-center md:justify-end gap-3">
        <a
          href="https://github.com/Matheus-Lino"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors"
          aria-label="GitHub"
        >
          <Github size={18} />
        </a>
        <a
          href="https://www.linkedin.com/in/matheuslinodev/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin size={18} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
