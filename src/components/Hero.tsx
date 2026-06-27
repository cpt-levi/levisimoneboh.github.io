import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">SUPPLY CHAIN & ANALYTICS PROFESSIONAL


        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6 text-5xl font-bold leading-tight tracking-tight md:text-7xl text-secondary">

          Levi K.
          <br />
          <span className="text-gradient text-secondary">Simon-Eboh</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted-foreground">

          Translating operational data into actionable insights. Optimizing supply chains,
          improving performance, and leveraging analytics to drive business results.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-4">

          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:glow-amber hover:scale-105">

            View Projects
          </a>
          <a
            href="/Levi_Simon-Eboh_CV.pdf"
            download="Levi_Simon-Eboh_CV.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary">

            My Resume
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2">

        <a href="#projects" className="text-muted-foreground transition-colors hover:text-primary">
          <ArrowDown size={20} className="animate-bounce" />
        </a>
      </motion.div>
    </section>);

};

export default Hero;
