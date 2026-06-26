import { motion } from "framer-motion";
import { Briefcase, Download, MapPin, GraduationCap, Trophy, Wrench, ArrowRight, Heart, Users, Globe, Flag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import threeMlogo from "@/assets/logos/3m.png";
import ucdLogo from "@/assets/logos/ucd.jpg";
import fanshaweLogo from "@/assets/logos/fanshawe.jpg";
import monashLogo from "@/assets/logos/monash-new.png";

const experiences = [
  {
    title: "Operations Specialist",
    company: "Sobic Co, Lagos, NG",
    period: "Aug 2022 - Jul 2025",
    logo: null,
    logoInitials: { initials: "S", bg: "bg-[hsl(210,55%,11%)]", text: "text-white", border: "border-2 border-white/40" },
    description: "Developed and implemented new operational strategies leading to a 15% increase in productivity. Analyzed OTIF delivery data to determine trends and areas of improvement. Measured and presented on KPIs including late deliveries, causing an improvement in service levels.",
  },
  {
    title: "Supply Chain Analyst",
    company: "3M, London, ON, Canada",
    period: "Mar 2022 - Jul 2022",
    logo: threeMlogo,
    logoInitials: null,
    description: "Improved OTIF by 60%, decreased backorder value to less than $10,000 and increased LTA to 100%. Maintained inventory to less than the $1.4M target while achieving high service level targets.",
  },
  {
    title: "Distribution Center Administrator",
    company: "3M, London, ON, Canada",
    period: "Jan 2021 - Mar 2022",
    logo: threeMlogo,
    logoInitials: null,
    description: "Collaborated with 3PL companies to ensure timely pick up and high service levels. Worked regularly in SAP to ensure rapid identification and resolution of shipping problems. Reduced annual accessorial and route point charges.",
  },
];

const education = [
  { title: "MSc Business Analytics", school: "University College Dublin", period: "Sep 2025 - Sep 2026", logo: ucdLogo, detail: "Statistical Learning, Optimization, Data Mining, Programming for Analytics." },
  { title: "Grad Cert: Logistics & Supply Chain Management", school: "Fanshawe College, Canada", period: "May 2020 - Apr 2021", logo: fanshaweLogo, detail: "Operations Management, Risk Assessment, Transportation & Logistics." },
  { title: "Grad Cert: International Business Management", school: "Fanshawe College, Canada", period: "Sep 2019 - Apr 2020", logo: fanshaweLogo, detail: "Global Value Chain, Project Leadership, International Trade Finance." },
  { title: "BBusSc Economics & Management", school: "Monash University, South Africa", period: "Feb 2013 - May 2016", logo: monashLogo, detail: "Econometrics, Business Data Modelling, Business Statistics.", monashWhiteBg: true },
];

const coreSkills = ["Production Planning", "Supply Chain Analytics", "Python", "SQL", "R", "Tableau", "SAP ERP & APO"];
const proficientSkills = ["Excel", "Lean Manufacturing", "Data Wrangling", "Modelling", "Automation", "Demand & Supply Planning", "Stakeholder Management", "Lean Six Sigma", "Technical Communication"];

const awards = [
  { title: "UCD MSc Academic Excellence Award", org: "University College Dublin" },
  { title: "Valedictorian", org: "Fanshawe College" },
  { title: "Harry Rawson Award", org: "Fanshawe College" },
  { title: "Returning International Student Award", org: "Fanshawe College" },
  { title: "Regional Winner - ASCM/Deloitte Supply Chain Case Competition", org: "ASCM & Deloitte", link: "https://www.linkedin.com/posts/ascmorg_congratulations-to-the-winners-of-the-regional-activity-6775066898867613696-kJbf?utm_source=share&utm_medium=member_desktop&rcm=ACoAACvHdyEBL21m9XO2uxa6OqzplJkSgTuNvWc" },
];

const volunteeringActivities = [
  { title: "President", org: "Fanshawe International Students Association", period: "2020 - 2021", icon: Users, description: "Led the international student body, organized cultural events, and advocated for student welfare and inclusion across campus.", logo: fanshaweLogo },
  { title: "Fund Raising Coordinator", org: "Youth and Culture Advancement Club", period: "2019 - 2020", icon: Heart, description: "Coordinated fundraising campaigns and community outreach programs supporting youth development and cultural exchange initiatives.", logo: monashLogo, monashWhiteBg: true },
  { title: "Global Leadership Program", org: "University College Dublin", period: "2025 - 2026", icon: Globe, description: "Participating in UCD's Global Leadership Program, developing cross-cultural leadership skills and engaging in community impact projects.", logo: ucdLogo },
  { title: "Red Squad Volunteer", org: "Fanshawe College", period: "2019 - 2021", icon: Flag, description: "Volunteered at college events, supporting orientation activities and helping new students integrate into campus life.", logo: fanshaweLogo },
];

const Experience = () => {
  return (
    <section className="relative z-10 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16 flex items-end justify-between">
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">Career</p>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Experience</h1>
          </div>
          <a href="https://drive.google.com/file/d/1P9-mGgJyQofFE_vDa5K997CrXh4z3Opd/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 border border-border px-5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-primary hover:text-primary md:inline-flex">
            <Download size={16} /> Download CV
          </a>
        </motion.div>

        {/* Contact bar */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-12 flex flex-wrap gap-6 border border-border bg-card p-4 font-mono text-[11px] text-muted-foreground">
          <span className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> Dublin, Ireland</span>
          <Link to="/contact" className="flex items-center gap-2 text-primary hover:underline">Get in Touch <ArrowRight size={12} /></Link>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-10 border-l border-border pl-8">
          {experiences.map((exp, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
              <div className="absolute -left-[2.55rem] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card">
                <Briefcase size={12} className="text-primary" />
              </div>
              <div className="flex items-start gap-4">
                {exp.logo ? (
                  <img src={exp.logo} alt={exp.company} className="h-10 w-10 shrink-0 rounded-lg object-contain bg-white p-0.5" />
                ) : (
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${exp.logoInitials!.bg} ${exp.logoInitials!.text} ${exp.logoInitials!.border || ''} text-base font-bold shadow-sm`}>
                    {exp.logoInitials!.initials}
                  </div>
                )}
                <div>
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-primary">{exp.period}</p>
                  <h3 className="text-lg font-bold text-foreground">{exp.title}</h3>
                  <p className="mb-2 text-sm text-muted-foreground">{exp.company}</p>
                  <p className="text-sm leading-[1.7] text-muted-foreground">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 mb-16">
          <h2 className="mb-8 flex items-center gap-2 text-2xl font-bold">
            <GraduationCap size={22} className="text-primary" /> Education
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((edu, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-4 border border-border bg-card p-5">
                <img src={edu.logo} alt={edu.school} className={`h-10 w-10 rounded object-contain ${(edu as any).monashWhiteBg ? 'bg-white p-0.5' : ''}`} />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary">{edu.period}</p>
                  <h3 className="font-bold text-foreground">{edu.title}</h3>
                  <p className="text-sm text-muted-foreground">{edu.school}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{edu.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills - tiered */}
        <div className="grid gap-12 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
              <Wrench size={20} className="text-primary" /> Skills & Tools
            </h2>
            <div className="mb-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-primary">Core / Expert</p>
              <div className="flex flex-wrap gap-2">
                {coreSkills.map((skill) => (
                  <span key={skill} className="border border-primary bg-primary/10 px-3 py-1.5 font-mono text-xs font-medium text-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Proficient</p>
              <div className="flex flex-wrap gap-2">
                {proficientSkills.map((skill) => (
                  <span key={skill} className="border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Awards */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
              <Trophy size={20} className="text-primary" /> Awards & Recognition
            </h2>
            <div className="space-y-3">
              {awards.map((award, i) => (
                <div key={i} className="flex items-start gap-3 border border-border bg-card p-4">
                  <Star size={16} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    {award.link ? (
                      <a href={award.link} target="_blank" rel="noopener noreferrer" className="font-bold text-foreground hover:text-primary transition-colors">
                        {award.title}
                      </a>
                    ) : (
                      <p className="font-bold text-foreground">{award.title}</p>
                    )}
                    <p className="text-xs text-muted-foreground">{award.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Leadership & Community */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20">
          <h2 className="mb-8 flex items-center gap-2 text-2xl font-bold">
            <Users size={22} className="text-primary" /> Leadership & Community
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {volunteeringActivities.map((act) => (
              <div key={act.title} className="border border-border bg-card p-6 transition-all hover:border-primary/30">
                <div className="mb-4 flex items-center gap-3">
                  <img src={act.logo} alt={act.org} className={`h-10 w-10 rounded object-contain ${(act as any).monashWhiteBg ? 'bg-white p-0.5' : ''}`} />
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <act.icon size={20} className="text-primary" />
                  </div>
                </div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-primary">{act.period}</p>
                <h3 className="mb-1 text-lg font-bold text-foreground">{act.title}</h3>
                <p className="mb-3 text-sm font-medium text-muted-foreground">{act.org}</p>
                <p className="text-sm leading-[1.7] text-muted-foreground">{act.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 border border-border bg-card p-10 text-center">
          <h2 className="mb-4 text-2xl font-bold text-foreground">Want to work together?</h2>
          <p className="mx-auto mb-6 max-w-md text-muted-foreground">I'm open to analytics and supply chain roles, internships, and graduate programs.</p>
          <Link to="/contact" className="btn-clip inline-flex items-center gap-2 bg-primary px-7 py-3.5 font-mono text-[13px] uppercase tracking-[0.1em] text-primary-foreground transition-all hover:brightness-110">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
