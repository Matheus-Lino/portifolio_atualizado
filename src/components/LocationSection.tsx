import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const LocationSection = () => {
  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-card border border-border"
      >
        <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <MapPin className="text-primary" size={15} />
        </span>
        <p className="font-heading text-xs sm:text-sm font-semibold whitespace-nowrap">
          Campinas, SP <span className="text-muted-foreground">• Brasil</span>
        </p>
      </motion.div>
    </div>
  );
};

export default LocationSection;
