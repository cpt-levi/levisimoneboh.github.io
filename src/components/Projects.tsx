import { motion } from "framer-motion";
import { ExternalLink, Github, FileText, BarChart3, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const projects = [
  {
    slug: "supplier-performance-analytics",
    title: "Supplier Performance Analytics",
    description: "End-to-end analysis of supplier delivery, quality, and cost performance using Python and Tableau. Built interactive dashboards to identify underperforming suppliers and recommend sourcing strategies.",
    tags: ["Python", "Tableau", "Data Analysis", "Supply Chain"],
    reportUrl: "/reports/supplier-performance.html",
    dashboardUrl: "https://public.tableau.com/views/SupplierPerformanceDashboard_17717235222740/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    githubUrl: "https://github.com/cpt-levi/supplier-performance-analytics-",
    vizPattern: "repeating-linear-gradient(90deg, hsl(180 55% 44%) 0px, transparent 1px, transparent 8px), repeating-linear-gradient(0deg, hsl(180 55% 44%) 0px, transparent 1px, transparent 8px)",
  },
  {
    slug: "urbaneats-expansion",
    title: "UrbanEats Restaurant Expansion Analysis",
    description: "Location intelligence study for a restaurant chain expansion. Evaluated demographic, economic, and competitive data across candidate cities using Tableau dashboards to recommend optimal expansion targets.",
    tags: ["Tableau", "Data Visualization", "Business Strategy", "Location Analysis"],
    reportUrl: "/reports/urbaneats-expansion.html",
    dashboardUrl: "https://public.tableau.com/shared/JTFPZBM5D?:display_count=n&:origin=viz_share_link",
    githubUrl: null,
    vizPattern: "radial-gradient(circle at 20% 50%, hsl(180 55% 44%) 1px, transparent 1px), radial-gradient(circle at 80% 30%, hsl(180 55% 44%) 1px, transparent 1px), radial-gradient(circle at 50% 80%, hsl(180 55% 44%) 1px, transparent 1px)",
  },
  {
    slug: "alloy-optimization",
    title: "Supply Chain Cost Optimization Under Carbon & Trade Policy Risk",
    description: "Extended a base-case alloy production optimization model to incorporate carbon taxes, EU ETS costs, and tariff risks using linear programming in Mosel/Xpress, with scenario-based sensitivity analysis.",
    tags: ["Optimization", "Mosel/Xpress", "Supply Chain", "Linear Programming"],
    reportUrl: "/reports/alloy-optimization.html",
    dashboardUrl: null,
    githubUrl: null,
    vizPattern: "repeating-linear-gradient(135deg, hsl(180 55% 44%) 0px, transparent 1px, transparent 16px)",
  },
  {
    slug: "irish-port-analysis",
    title: "Irish Maritime Trade Concentration & Supply Chain Resilience",
    description: "Statistical analysis of Ireland's port network (2020-2025), examining trade concentration, import-export imbalances, seasonality, and resilience to disruptions like COVID-19 and Brexit using hypothesis testing and regression.",
    tags: ["Statistics", "R", "Data Analysis", "Trade"],
    reportUrl: "/reports/irish-port-analysis.html",
    dashboardUrl: null,
    githubUrl: null,
    vizPattern: "repeating-linear-gradient(45deg, hsl(180 55% 44%) 0px, transparent 1px, transparent 12px), repeating-linear-gradient(-45deg, hsl(180 55% 44%) 0px, transparent 1px, transparent 24px)",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">Portfolio</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Selected Projects</h2>
        </motion.div>

        {/* Featured Project - first one, full width */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group relative mb-8 overflow-hidden border border-border bg-card p-10 transition-all hover:border-primary/30 hover:shadow-lg"
        >
          {/* Subtle data pattern background */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: projects[0].vizPattern,
          }} />
          <div className="relative z-10">
            <span className="mb-4 inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Featured Project</span>
            <div className="mb-4 flex flex-wrap gap-2">
              {projects[0].tags.map((tag) => (
                <span key={tag} className="border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary">{tag}</span>
              ))}
            </div>
            <h3 className="mb-3 text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary md:text-3xl">{projects[0].title}</h3>
            <p className="mb-6 max-w-2xl text-sm leading-[1.7] text-muted-foreground md:text-base">{projects[0].description}</p>
            <div className="flex items-center gap-4">
              <Link to={`/projects/${projects[0].slug}`} className="btn-clip inline-flex items-center gap-2 bg-primary px-6 py-3 font-mono text-[12px] uppercase tracking-[0.1em] text-primary-foreground transition-all hover:brightness-110">
                View Details <ArrowRight size={14} />
              </Link>
              {projects[0].dashboardUrl && (
                <a href={projects[0].dashboardUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border border-border px-4 py-2.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                  <BarChart3 size={14} /> Dashboard
                </a>
              )}
              {projects[0].githubUrl && (
                <a href={projects[0].githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border border-border px-4 py-2.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                  <Github size={14} /> Code
                </a>
              )}
            </div>
          </div>
        </motion.article>

        {/* Remaining projects - 2 column grid with data viz textures */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="grid gap-6 md:grid-cols-2"
        >
          {projects.slice(1).map((project) => (
            <motion.article
              key={project.slug}
              variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              className="group relative overflow-hidden border border-border bg-card p-8 transition-all hover:border-l-primary hover:border-l-2 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Subtle data viz texture */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: project.vizPattern,
              }} />
              <div className="relative z-10">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-medium text-accent-foreground">{tag}</span>
                  ))}
                </div>
                <h3 className="mb-2 text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="mb-6 text-sm leading-[1.7] text-muted-foreground">{project.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-3">
                    {project.reportUrl && (
                      <a href={project.reportUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                        <FileText size={14} /> Report
                      </a>
                    )}
                    {project.dashboardUrl && (
                      <a href={project.dashboardUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                        <BarChart3 size={14} /> Dashboard
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                        <Github size={14} /> Code
                      </a>
                    )}
                  </div>
                  <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-primary transition-colors hover:underline">
                    Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 text-center">
          <p className="text-muted-foreground">Interested in my work?</p>
          <Link to="/contact" className="mt-2 inline-flex items-center gap-2 font-mono text-sm font-semibold text-primary transition-colors hover:underline">
            Let's talk <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
