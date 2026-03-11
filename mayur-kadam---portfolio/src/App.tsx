/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  ChevronRight,
  Phone,
  MapPin,
  Award,
  Trophy,
  Users,
  CheckCircle,
  GraduationCap,
  School
} from "lucide-react";
import { useState, useEffect } from "react";

const PROJECTS = [
  {
    title: "Support Automation Suite",
    description: "A collection of scripts and tools designed to automate repetitive support tasks and log analysis.",
    tags: ["Python", "Shell", "Regex", "Automation"],
    image: "https://picsum.photos/seed/automation/800/600",
    link: "#"
  },
  {
    title: "Knowledge Base Portal",
    description: "A centralized documentation hub for internal teams to resolve common technical issues faster.",
    tags: ["React", "Markdown", "Search Engine", "Tailwind"],
    image: "https://picsum.photos/seed/kb/800/600",
    link: "#"
  },
  {
    title: "Incident Tracking Dashboard",
    description: "Real-time visualization of support tickets and system health metrics for the engineering team.",
    tags: ["TypeScript", "D3.js", "API Integration", "Monitoring"],
    image: "https://picsum.photos/seed/dashboard/800/600",
    link: "#"
  }
];

const SKILLS = [
  { name: "Technical Support", icon: <Globe className="w-5 h-5" />, items: ["Troubleshooting", "Incident Management", "SLA Compliance", "Customer Success"] },
  { name: "Systems & OS", icon: <Cpu className="w-5 h-5" />, items: ["Linux/Unix", "Windows Server", "Virtualization", "Active Directory"] },
  { name: "Networking & Cloud", icon: <Layers className="w-5 h-5" />, items: ["TCP/IP", "DNS/DHCP", "AWS/Azure", "VPN/Firewalls"] },
  { name: "Tools & Scripting", icon: <Code2 className="w-5 h-5" />, items: ["SQL", "Python/Bash", "Jira/Zendesk", "Postman/APIs"] }
];

const ACHIEVEMENTS = [
  {
    title: "Reward and Recognition (R&R)",
    description: "Maintained defined quality benchmarks and received R&R for consistent performance excellence.",
    icon: <Award className="w-6 h-6" />
  },
  {
    title: "90% CSAT Score",
    description: "Maintained a consistent 90% Customer Satisfaction score through SLA adherence and effective communication.",
    icon: <Trophy className="w-6 h-6" />
  },
  {
    title: "High-Volume Management",
    description: "Successfully handled high-volume ticket queries and ensured timely escalations to engineering teams.",
    icon: <CheckCircle className="w-6 h-6" />
  },
  {
    title: "Team Mentorship",
    description: "Trained junior team members on ticket handling processes, workflows, and quality standards.",
    icon: <Users className="w-6 h-6" />
  }
];

const EDUCATION = [
  {
    degree: "BE Computer Engineering",
    institution: "Ajeenkya DY Patil School of Engineering",
    result: "CGPA: 8.58/10",
    icon: <GraduationCap className="w-6 h-6" />
  },
  {
    degree: "Higher Secondary Education (12th Science)",
    institution: "Bharat English School and Jr. College",
    result: "Percentage: 66.15%",
    icon: <School className="w-6 h-6" />
  },
  {
    degree: "Secondary School Education",
    institution: "Sayajinath Maharaj Vidyalay",
    result: "Percentage: 89.20%",
    icon: <School className="w-6 h-6" />
  }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans">
      {/* Top Contact Bar */}
      <div className="hidden md:block fixed top-0 w-full z-[60] py-2 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-slate-500">
          <div className="flex gap-6">
            <a href="mailto:kadammayur566@gmail.com" className="flex items-center gap-2 hover:text-slate-900 transition-colors">
              <Mail className="w-3 h-3" /> kadammayur566@gmail.com
            </a>
            <a href="tel:+918830978663" className="flex items-center gap-2 hover:text-slate-900 transition-colors">
              <Phone className="w-3 h-3" /> +91 8830978663
            </a>
          </div>
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-2">
              <MapPin className="w-3 h-3" /> Pune, Maharashtra, India
            </span>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-slate-900 transition-colors">
              <Linkedin className="w-3 h-3" /> LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 md:top-8 w-full z-50 transition-all duration-300 ${scrolled ? "glass py-4" : "py-8"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-display italic font-bold tracking-tighter"
          >
            MK.
          </motion.div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-slate-200/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-slate-200/20 rounded-full blur-[120px]" />
          </div>

          <div className="relative z-10 text-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xs uppercase tracking-[0.4em] text-slate-500 mb-6"
            >
              Mayur Kadam • Technical Support Engineer
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl md:text-8xl lg:text-9xl font-display italic leading-none mb-8 text-gradient"
            >
              Solving Complex <br /> Challenges.
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center gap-6"
            >
              <a href="#projects" className="px-8 py-4 glass rounded-full text-sm uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all duration-500">
                View Work
              </a>
              <a href="#contact" className="px-8 py-4 border border-slate-200 rounded-full text-sm uppercase tracking-widest hover:border-slate-900 transition-all duration-500">
                Let's Talk
              </a>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-slate-200 to-slate-400" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400">Scroll</span>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display italic mb-8">Bridging the gap <br /> between tech and users.</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                I'm a Technical Support Engineer dedicated to resolving complex technical issues and improving user experiences. With 1 year of hands-on experience in troubleshooting, incident management, and system optimization, I thrive on turning technical obstacles into seamless solutions.
              </p>
              <div className="flex gap-8">
                <div className="flex flex-col">
                  <span className="text-3xl font-display italic">1</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400">Year Exp.</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-display italic">500+</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400">Tickets Resolved</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-display italic">98%</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400">CSAT Score</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 glass rounded-3xl rotate-3" />
              <img 
                src="https://picsum.photos/seed/profile/800/800" 
                alt="Profile" 
                className="absolute inset-0 w-full h-full object-cover rounded-3xl -rotate-3 transition-transform hover:rotate-0 duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-32 px-6 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 mb-4 block">Milestones</span>
              <h2 className="text-5xl font-display italic">Key Achievements</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {ACHIEVEMENTS.map((achievement, idx) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 glass rounded-3xl hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-md"
                >
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 text-slate-600">
                    {achievement.icon}
                  </div>
                  <h3 className="text-xl font-display italic mb-4">{achievement.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 mb-4 block">Academic Background</span>
              <h2 className="text-5xl font-display italic">Education</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 glass rounded-3xl hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-md"
                >
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 text-slate-600">
                    {edu.icon}
                  </div>
                  <h3 className="text-xl font-display italic mb-2">{edu.degree}</h3>
                  <p className="text-sm text-slate-600 mb-4">{edu.institution}</p>
                  <div className="inline-block px-4 py-1 bg-slate-100 rounded-full text-[10px] uppercase tracking-widest text-slate-500">
                    {edu.result}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-20">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 mb-4 block">Selected Works</span>
                <h2 className="text-5xl md:text-7xl font-display italic">Featured Projects</h2>
              </div>
              <a href="#" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">
                View All <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6 shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <ExternalLink className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest px-3 py-1 bg-slate-100 rounded-full text-slate-500">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-display italic mb-2">{project.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{project.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 mb-4 block">Capabilities</span>
            <h2 className="text-5xl font-display italic">Expertise</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 glass rounded-3xl hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 text-slate-600">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-display italic mb-6">{skill.name}</h3>
                <ul className="space-y-3">
                  {skill.items.map(item => (
                    <li key={item} className="text-sm text-slate-600 flex items-center gap-2">
                      <div className="w-1 h-1 bg-slate-300 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto glass rounded-[40px] p-12 md:p-24 text-center shadow-sm">
            <h2 className="text-4xl md:text-6xl font-display italic mb-8">Have a project in mind?</h2>
            <p className="text-xl text-slate-600 mb-12">I'm currently available for freelance work and collaborations.</p>
            <a 
              href="mailto:kadammayur566@gmail.com" 
              className="inline-flex items-center gap-4 text-2xl md:text-4xl font-display italic hover:opacity-50 transition-opacity border-b border-slate-200 pb-2"
            >
              kadammayur566@gmail.com <ChevronRight className="w-8 h-8" />
            </a>
            
            <div className="flex justify-center gap-8 mt-16">
              <a href="#" className="p-4 bg-slate-100 rounded-full hover:bg-slate-900 hover:text-white transition-all duration-500">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 bg-slate-100 rounded-full hover:bg-slate-900 hover:text-white transition-all duration-500">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:kadammayur566@gmail.com" className="p-4 bg-slate-100 rounded-full hover:bg-slate-900 hover:text-white transition-all duration-500">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.4em] text-slate-300">
              © 2026 Mayur Kadam. All Rights Reserved.
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-200">
              Pune, Maharashtra, India
            </span>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[10px] uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </footer>
    </div>
  );
}
