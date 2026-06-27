import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Download, MapPin, Mail, Phone } from "lucide-react";

const experiences = [
{
  type: "work" as const,
  title: "Operations Specialist",
  company: "Sobic Co, Lagos, NG",
  period: "Aug 2022 — Jul 2025",
  logo: { initials: "S", bg: "bg-purple-600", text: "text-white" },
  description:
  "Developed and implemented new operational strategies leading to a 15% increase in productivity. Analyzed OTIF delivery data to determine trends and areas of improvement. Measured and presented on KPIs including late deliveries, causing an improvement in service levels."
},
{
  type: "work" as const,
  title: "Supply Chain Analyst",
  company: "3M, London, ON, Canada",
  period: "Mar 2022 — Jul 2022",
  logo: { initials: "3M", bg: "bg-red-600", text: "text-white" },
  description:
  "Improved OTIF by 60%, decreased backorder value to less than $10,000 and increased LTA to 100%. Maintained inventory to less than the $1.4M target while achieving high service level targets."
},
{
  type: "work" as const,
  title: "Distribution Center Administrator",
  company: "3M, London, ON, Canada",
  period: "Jan 2021 — Mar 2022",
  logo: { initials: "3M", bg: "bg-red-600", text: "text-white" },
  description:
  "Collaborated with 3PL companies to ensure timely pick up and high service levels. Worked regularly in SAP to ensure rapid identification and resolution of shipping problems. Reduced annual accessorial and route point charges."
}];


const education = [
{
  title: "MSc Business Analytics",
  company: "University College Dublin, Ireland",
  period: "Sep 2025 — Sep 2026",
  logo: { initials: "UCD", bg: "bg-blue-700", text: "text-white" },
  description: "Grade: 3.6 — Statistical Learning, Optimization, Data Mining, Programming for Analytics."
},
{
  title: "Grad Cert: Logistics & Supply Chain Management",
  company: "Fanshawe College, Canada",
  period: "May 2020 — Apr 2021",
  logo: { initials: "FC", bg: "bg-red-600", text: "text-white" },
  description: "Grade: 4.16 — Operations Management, Risk Assessment, Transportation & Logistics."
},
{
  title: "Grad Cert: International Business Management",
  company: "Fanshawe College, Canada",
  period: "Sep 2019 — Apr 2020",
  logo: { initials: "FC", bg: "bg-red-600", text: "text-white" },
  description: "Grade: 4.2 — Global Value Chain, Project Leadership, International Trade Finance."
},
{
  title: "BBusSc Economics & Management",
  company: "Monash University, South Africa",
  period: "Feb 2013 — May 2016",
  logo: { initials: "M", bg: "bg-black", text: "text-white" },
  description: "Grade: 72% — Econometrics, Business Data Modelling, Business Statistics."
}];


const skills = [
"Python", "SQL", "R", "Excel", "Tableau", "SAP ERP & APO",
"Six Sigma", "Lean", "Data Wrangling", "Modelling", "Automation",
"Demand & Supply Planning", "Stakeholder Management", "Scrum"];


const awards = [
"UCD MSc Academic Excellence Award",
"Valedictorian",
"Harry Rawson Award",
"Returning International Student Award",
"Regional Winner — ASCM/Deloitte Supply Chain Case Competition"];


const Resume = () => {
  return (
    <section id="resume" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex items-end justify-between">

          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.3em] text-primary">Experience</p>
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Resume</h2>
          </div>
          <a
            href="/Levi_Simon-Eboh_CV.pdf"
            download="Levi_Simon-Eboh_CV.pdf"
            className="hidden items-center gap-2 rounded-full border border-border px-5 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary md:inline-flex">

            <Download size={16} />
            Download CV
          </a>
        </motion.div>

        {/* Contact info bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-wrap gap-6 rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">

          <span className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> Dublin, Ireland</span>
          <span className="flex items-center gap-2"><Mail size={14} className="text-primary" />simonlevikosiso@gmail.com</span>
          <span className="flex items-center gap-2"><Phone size={14} className="text-primary" /> +353 87 033 7509</span>
        </motion.div>

        {/* Career Experience */}
        <div className="mb-16">
          <h3 className="mb-8 text-lg font-bold text-foreground flex items-center gap-2">
            <Briefcase size={18} className="text-primary" /> Career Experience
          </h3>
          <div className="relative space-y-8 border-l border-border pl-8">
            {experiences.map((exp, i) =>
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative">

               <div className="absolute -left-[2.55rem] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card">
                  <Briefcase size={12} className="text-primary" />
                </div>
                <div className="flex items-start gap-4">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${exp.logo.bg} ${exp.logo.text} text-xs font-bold shadow-sm`}>
                    {exp.logo.initials}
                  </div>
                  <div>
                    <p className="mb-1 text-xs uppercase tracking-widest text-primary">{exp.period}</p>
                    <h3 className="text-lg font-bold text-foreground">{exp.title}</h3>
                    <p className="mb-2 text-sm text-muted-foreground">{exp.company}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="mb-8 text-lg font-bold text-foreground flex items-center gap-2">
            <GraduationCap size={18} className="text-primary" /> Education
          </h3>
          <div className="relative space-y-8 border-l border-border pl-8">
            {education.map((edu, i) =>
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative">

                <div className="absolute -left-[2.55rem] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card">
                  <GraduationCap size={12} className="text-primary" />
                </div>
                <div className="flex items-start gap-4">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${edu.logo.bg} ${edu.logo.text} text-xs font-bold shadow-sm`}>
                    {edu.logo.initials}
                  </div>
                  <div>
                    <p className="mb-1 text-xs uppercase tracking-widest text-primary">{edu.period}</p>
                    <h3 className="text-lg font-bold text-foreground">{edu.title}</h3>
                    <p className="mb-2 text-sm text-muted-foreground">{edu.company}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{edu.description}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Skills & Awards */}
        <div className="grid gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>

            <h3 className="mb-6 text-lg font-bold text-foreground">Skills & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) =>
              <span
                key={skill}
                className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-primary hover:text-primary">

                  {skill}
                </span>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>

            <h3 className="mb-6 text-lg font-bold text-foreground">Awards & Recognition</h3>
            <ul className="space-y-2">
              {awards.map((award) =>
              <li key={award} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {award}
                </li>
              )}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>);

};

export default Resume;
