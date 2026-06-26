import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, FileText, BarChart3, Github, ExternalLink } from "lucide-react";
import { projects } from "@/components/Projects";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold">Project not found</h1>
          <Link to="/projects" className="text-primary hover:underline">Back to Projects</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft size={16} /> Back to Projects
          </Link>

          <div className="mb-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">{project.title}</h1>
          <p className="mb-10 text-lg leading-relaxed text-muted-foreground">{project.description}</p>

          {/* Action buttons */}
          <div className="mb-12 flex flex-wrap gap-3">
            {project.reportUrl && (
              <a
                href={project.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-105"
              >
                <FileText size={16} /> View Full Report
              </a>
            )}
            {project.dashboardUrl && (
              <a
                href={project.dashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <BarChart3 size={16} /> View Live Dashboard
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Github size={16} /> View GitHub Repository
              </a>
            )}
          </div>

          {/* Embedded report preview */}
          {project.reportUrl && (
            <div className="overflow-hidden rounded-lg border border-border">
              <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-3">
                <ExternalLink size={14} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Project Report</span>
              </div>
              <iframe
                src={project.reportUrl}
                title={project.title}
                className="h-[70vh] w-full border-0"
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectDetail;
