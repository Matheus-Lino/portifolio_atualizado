import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import CertificatesSection from "@/components/CertificatesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const sectionMotion = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: "easeOut" },
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <motion.div {...sectionMotion}>
        <AboutSection />
      </motion.div>
      <motion.div {...sectionMotion}>
        <SkillsSection />
      </motion.div>
      <motion.div {...sectionMotion}>
        <ProjectsSection />
      </motion.div>
      <motion.div {...sectionMotion}>
        <ExperienceSection />
      </motion.div>
      <motion.div {...sectionMotion}>
        <EducationSection />
      </motion.div>
      <motion.div {...sectionMotion}>
        <CertificatesSection />
      </motion.div>
      <motion.div {...sectionMotion}>
        <ContactSection />
      </motion.div>
      <Footer />
    </div>
  );
};

export default Index;
