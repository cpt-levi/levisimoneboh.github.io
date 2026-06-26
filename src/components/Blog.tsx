import { motion } from "framer-motion";
import { ArrowRight, Calendar, BookOpen } from "lucide-react";

const posts = [
  {
    title: "90% of Ireland's Trade Moves by Sea. Here's What the Numbers Actually Show.",
    excerpt: "A statistical deep-dive into Irish maritime trade reveals a system that is resilient in some ways, and quietly fragile in others.",
    pullQuote: "Ireland's port network appears robust on the surface - but dig into the concentration metrics, and the fragility becomes clear.",
    date: "November 2025",
    readTime: "6 min read",
    tag: "Analytics",
    url: "https://medium.com/@simonlevikosiso/90-of-irelands-trade-moves-by-sea-here-s-what-the-numbers-actually-show-b50ec1bd2cd7",
  },
];

const upcomingTopics = [
  "How I Used Linear Programming to Optimise Alloy Production Under Carbon Tax Uncertainty",
  "Supplier Scorecards That Actually Work: Lessons From 3M",
  "The Business Case for Chess Thinking in Supply Chain Strategy",
];

const Blog = () => {
  return (
    <section id="blog" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">Insights</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Writing</h2>
        </motion.div>

        {/* Featured post - full width with data viz background */}
        {posts.map((post) => (
          <motion.a
            key={post.title}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative block overflow-hidden border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg md:p-10"
          >
            {/* Subtle data viz texture */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
              backgroundImage: "repeating-linear-gradient(90deg, hsl(180 55% 44%) 0px, transparent 1px, transparent 20px), repeating-linear-gradient(0deg, hsl(180 55% 44%) 0px, transparent 1px, transparent 40px)",
            }} />
            <div className="relative z-10">
              <div className="mb-4 flex items-center gap-3">
                <span className="border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] font-medium text-primary">{post.tag}</span>
                <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                  <Calendar size={12} /> {post.date}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">{post.readTime}</span>
              </div>

              <h3 className="mb-4 text-2xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary md:text-3xl">
                {post.title}
              </h3>

              <p className="mb-6 text-[15px] leading-[1.7] text-muted-foreground">{post.excerpt}</p>

              {/* Pull quote */}
              <blockquote className="mb-6 border-l-2 border-primary pl-4 text-sm italic leading-relaxed text-muted-foreground">
                "{post.pullQuote}"
              </blockquote>

              <div className="inline-flex items-center gap-2 font-mono text-sm font-medium text-primary transition-transform group-hover:translate-x-1">
                Read on Medium <ArrowRight size={14} />
              </div>
            </div>
          </motion.a>
        ))}

        {/* Coming soon with subtle viz */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-12 overflow-hidden border border-border bg-card p-8"
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "radial-gradient(circle, hsl(180 55% 44%) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }} />
          <div className="relative z-10">
            <div className="mb-6 flex items-center gap-2">
              <BookOpen size={18} className="text-primary" />
              <h3 className="font-bold text-foreground">More analyses coming soon</h3>
            </div>
            <div className="space-y-4">
              {upcomingTopics.map((topic, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
                  <span className="leading-relaxed">{topic}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 font-mono text-[11px] text-muted-foreground/60">Check back for updates or follow me on Medium.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
