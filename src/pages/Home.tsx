import { motion } from "framer-motion";
import { ArrowRight, Linkedin, Github, Download, ChevronDown, Briefcase, Lightbulb, BookOpen, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import leviHeadshot from "@/assets/levi-headshot.png";
import HeroBackground from "@/components/HeroBackground";
import AnimatedCounter from "@/components/AnimatedCounter";
import { projects } from "@/components/Projects";
import threeMlogo from "@/assets/logos/3m.png";

const exploreItems = [
  { icon: Briefcase, title: "Experience", description: "3+ years in supply chain operations across 3M, Sobic Co, and more.", link: "/experience" },
  { icon: Lightbulb, title: "Projects", description: "Data-driven case studies in supply chain analytics and optimization.", link: "/projects" },
  { icon: BookOpen, title: "Writing", description: "Insights and thought leadership on analytics and operations.", link: "/writing" },
  { icon: MessageSquare, title: "Contact", description: "Interested in collaborating? Let's start a conversation.", link: "/contact" },
];

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[calc(100vh-73px)] items-center px-6">
        <HeroBackground />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 md:grid-cols-[1fr_340px] md:gap-16 md:pt-8">
          {/* Left: Text */}
          <div className="order-2 md:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary"
            >
              <span className="text-muted-foreground">//</span> Supply Chain & Analytics Professional
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-6 text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl lg:text-7xl"
            >
              I turn messy<br />
              supply chain data<br />
              into <span className="text-gradient">decisions</span><br />
              that stick.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-10 max-w-[520px] text-[15px] leading-[1.7] text-muted-foreground md:text-base"
            >
              I help operations teams cut waste, fix supply chains, and make confident decisions - backed by <strong className="font-semibold text-foreground">real data</strong>.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-10 flex gap-8"
            >
              <AnimatedCounter target={3} suffix="+" label="Years Experience" sublabel="Supply chain ops" delay={800} />
              <div className="w-px self-stretch bg-primary/30" />
              <AnimatedCounter target={60} suffix="%" label="OTIF Improvement" sublabel="Achieved at 3M" delay={1000} />
              <div className="w-px self-stretch bg-primary/30" />
              <AnimatedCounter target={3} suffix="" label="Continents" sublabel="Africa · N. America · Europe" delay={1200} />
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8 flex flex-wrap gap-4"
            >
              <Link
                to="/projects"
                className="btn-clip inline-flex items-center gap-2 bg-primary px-7 py-3.5 font-mono text-[13px] uppercase tracking-[0.1em] text-primary-foreground transition-all hover:brightness-110 hover:-translate-y-0.5"
              >
                Explore Projects <ArrowRight size={16} />
              </Link>
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 border border-muted-foreground/30 px-7 py-3.5 font-mono text-[13px] uppercase tracking-[0.1em] text-muted-foreground transition-all hover:border-primary hover:text-foreground hover:-translate-y-0.5"
              >
                View Experience
              </Link>
              <a
                href="/Levi_Simon-Eboh_CV.pdf"
                download="Levi_Simon-Eboh_CV.pdf"
                className="inline-flex items-center gap-2 border border-muted-foreground/30 px-7 py-3.5 font-mono text-[13px] uppercase tracking-[0.1em] text-muted-foreground transition-all hover:border-primary hover:text-foreground hover:-translate-y-0.5"
              >
                <Download size={16} /> Resume
              </a>
            </motion.div>

            {/* Previously at */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mb-6 flex items-center gap-4"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Previously at</span>
              <img src={threeMlogo} alt="3M" className="h-6 w-auto opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0" />
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex gap-5"
            >
              <a href="https://linkedin.com/in/levisimon-eboh" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary">
                <Linkedin size={14} /> LinkedIn
              </a>
              <a href="https://github.com/cpt-levi" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary">
                <Github size={14} /> GitHub
              </a>
            </motion.div>
          </div>

          {/* Right: Photo */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="order-1 flex justify-center md:order-2 md:justify-end"
          >
            <div className="relative w-[260px] md:w-[340px]">
              {/* Offset border block */}
              <div className="absolute inset-0 translate-x-3 translate-y-3 border border-primary/30" />
              {/* Corner brackets - larger & brighter */}
              <div className="absolute -left-3 -top-3 h-7 w-7 border-l-[3px] border-t-[3px] border-primary z-10" />
              <div className="absolute -right-3 -top-3 h-7 w-7 border-r-[3px] border-t-[3px] border-primary z-10" />
              <div className="absolute -bottom-3 -left-3 h-7 w-7 border-b-[3px] border-l-[3px] border-primary z-10" />
              <div className="absolute -bottom-3 -right-3 h-7 w-7 border-b-[3px] border-r-[3px] border-primary z-10" />
              {/* Photo with subtle teal tint */}
              <div
                role="img"
                aria-label="Levi K. Simon-Eboh"
                className="relative aspect-[4/5] overflow-hidden bg-card bg-cover bg-no-repeat"
                style={{
                  backgroundImage: `url(${leviHeadshot})`,
                  backgroundPosition: "46% 11%",
                  backgroundSize: "174%",
                  filter: "blur(0.18px) saturate(0.96) contrast(0.98)",
                }}
              >
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator - animated arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex"
        >
          <a href="#about" className="flex flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary">
            Scroll to explore
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={20} className="text-primary" />
            </motion.div>
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">About Me</h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-[15px] leading-[1.8] text-muted-foreground md:text-base"
          >
            <p>My foundation in Economics taught me to think in systems. Early in my career in supply chain operations, I saw how small inefficiencies can ripple across entire organisations. That experience shaped my interest in using data to design smarter, more resilient processes.</p>
            <p>Today, as an MSc Business Analytics student in Dublin, I work at the intersection of economics, operations, and analytics. I am particularly interested in supply chain analytics and strategic decision making in dynamic environments. My goal is to turn data into clear, actionable insights that create measurable impact.</p>
            <p>Leadership and global exposure have also shaped me. As President of the International Students Association, I worked across cultures to build community and drive engagement, experiences that strengthened my communication and adaptability.</p>
            <p>Outside of work, I enjoy learning about new cultures, attending cultural events, and volunteering. I play chess competitively with a 1600 rating on Chess.com, reflecting my appreciation for strategy and long term thinking. I am an avid Arsenal supporter and enjoy drawing in my free time. You can explore my artwork in the <Link to="/interests" className="text-primary hover:underline">Interests</Link> section.</p>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <a href="#featured-projects" className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">More below</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={18} className="text-primary" />
            </motion.div>
          </a>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section id="featured-projects" className="relative z-10 border-t border-border px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Featured Projects</h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {projects.slice(0, 4).map((project, i) => (
              <motion.div key={project.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex">
                <Link
                  to={`/projects/${project.slug}`}
                  className="group relative flex w-full flex-col overflow-hidden border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
                >
                  {/* Subtle data viz texture per card */}
                  <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
                    backgroundImage: `repeating-linear-gradient(${45 + i * 30}deg, hsl(180 55% 44%) 0px, transparent 1px, transparent ${12 + i * 4}px)`,
                  }} />
                  <div className="relative z-10">
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent-foreground">{tag}</span>
                      ))}
                    </div>
                    <h3 className="mb-2 text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">{project.title}</h3>
                    <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1 font-mono text-xs font-semibold text-primary">View Details <ArrowRight size={12} /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-8 text-center">
            <Link to="/projects" className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-primary transition-colors hover:underline">
              View All Projects <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Explore My Work */}
      <section className="relative z-10 border-t border-border px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Explore My Work</h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary" />
            <p className="mx-auto mt-6 max-w-lg text-muted-foreground">Discover my professional journey through projects, insights, and thought leadership.</p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {exploreItems.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex">
                <Link
                  to={item.link}
                  className="group flex w-full flex-col items-center border border-border bg-card p-8 text-center transition-all hover:border-primary hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <item.icon size={22} />
                  </div>
                  <h3 className="mb-2 font-bold text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  <ArrowRight size={16} className="mt-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
