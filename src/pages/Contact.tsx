import { motion } from "framer-motion";
import { Clipboard, Linkedin, Github, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "General", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formsubmit.co/ajax/simonlevikosiso@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
          _subject: `Portfolio contact: ${formData.subject}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setFormData({ name: "", email: "", subject: "General", message: "" });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText("simonlevikosiso@gmail.com");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <section className="relative z-10 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">Contact</p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Let's Connect</h1>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Whether you're hiring, collaborating, or just want to talk analytics or supply chain — I'd love to hear from you.
          </p>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-primary" />
        </motion.div>

        <div className="grid gap-10 md:grid-cols-[1fr_300px]">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-5 border border-border bg-card p-8"
          >
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                <option>Job Opportunity</option>
                <option>Collaboration</option>
                <option>General</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Message</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-clip inline-flex w-full items-center justify-center gap-2 bg-primary px-7 py-3.5 font-mono text-[13px] uppercase tracking-[0.1em] text-primary-foreground transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send size={16} /> {status === "sending" ? "Sending..." : "Send Message"}
            </button>
            {status === "sent" && (
              <p className="font-mono text-xs text-primary">Message sent. Thanks for reaching out.</p>
            )}
            {status === "error" && (
              <p className="font-mono text-xs text-destructive">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </motion.form>

          {/* Sidebar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-6">
            {/* Location */}
            <div className="border border-border bg-card p-6">
              <div className="mb-3 flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                <h3 className="font-bold text-foreground">Location</h3>
              </div>
              <p className="text-sm text-muted-foreground">Based in Dublin, Ireland. Open to remote and hybrid opportunities across Europe.</p>
            </div>

            {/* Social */}
            <div className="border border-border bg-card p-6">
              <h3 className="mb-4 font-bold text-foreground">Connect</h3>
              <div className="space-y-3">
                <a href="https://linkedin.com/in/levisimon-eboh" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Linkedin size={18} /> LinkedIn
                </a>
                <a href="https://github.com/cpt-levi" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Github size={18} /> GitHub
                </a>
                <button type="button" onClick={copyEmail} className="flex items-center gap-3 text-left text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Clipboard size={18} /> {copiedEmail ? "Email Copied" : "Copy Email"}
                </button>
              </div>
            </div>

            {/* Response time */}
            <div className="border border-border bg-card p-6">
              <p className="text-sm text-muted-foreground">I typically respond within <strong className="text-foreground">24–48 hours</strong>.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
