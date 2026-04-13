/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ReactNode } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MessageSquare, 
  ExternalLink, 
  Code2, 
  Globe, 
  Database, 
  Wrench, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Send,
  ChevronRight,
  Menu,
  X,
  MapPin,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// --- Data ---
const personalInfo = {
  name: "Prakash Kommarajula",
  role: "Software Developer | Full Stack Web Developer",
  location: "India",
  email: "prakashkommarajula@gmail.com",
  phone: "+91 9398872374",
  whatsapp: "https://wa.me/919398872374",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  image: "https://www.image2url.com/r2/default/images/1776090804919-f07213ae-5056-4628-8f60-cfaa75d5a642.jpg",
  summary: "Motivated Computer Science undergraduate with hands-on experience in full-stack web development and strong foundations in programming. Skilled in building scalable web applications and solving real-world problems through technology. Seeking opportunities to apply and expand technical expertise in software development."
};

const experience = [
  {
    role: "Web Development Intern",
    company: "Codesoft",
    duration: "July 2024 – August 2024",
    description: [
      "Developed responsive web applications using HTML, CSS, and JavaScript",
      "Ensured cross-browser compatibility and responsive design",
      "Debugged and optimized application performance for better efficiency",
      "Built projects including portfolio website, landing page, and calculator",
      "Collaborated in team environments using Git for version control"
    ]
  }
];

const education = [
  {
    institution: "SR University",
    degree: "Bachelor of Technology in Computer Science",
    duration: "2023 – 2027",
    gpa: "8.3/10"
  }
];

const projects = [
  {
    title: "Luminary",
    description: "Modern full-stack blogging platform. Users can write, publish, and engage with blogs. Features include comments, likes, bookmarks, analytics, and admin dashboard.",
    github: "#",
    tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    image: "/luminary.jpg"
  },
  {
    title: "AgriRent",
    description: "Agriculture equipment rental platform. Connects farmers with equipment owners. Features location-based discovery and secure booking/payment.",
    github: "#",
    tags: ["React", "Firebase", "Maps API"],
    image: "/agrirent.jpg"
  },
  {
    title: "Boring Maze Runner",
    description: "Interactive maze game with engaging gameplay. Features obstacle navigation and game mechanics.",
    github: "#",
    tags: ["JavaScript", "Canvas", "Game Dev"],
    image: "/maze.jpg"
  }
];

const skills = [
  { category: "Programming Languages", items: ["C", "Java", "Python"], icon: <Code2 className="w-5 h-5" /> },
  { category: "Web Development", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind"], icon: <Globe className="w-5 h-5" /> },
  { category: "Databases", items: ["SQL", "MySQL"], icon: <Database className="w-5 h-5" /> },
  { category: "Tools & Technologies", items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"], icon: <Wrench className="w-5 h-5" /> }
];

const certifications = [
  "EDUSKILLS – Virtual Internship",
  "Complete UNIX and Linux OS Fundamentals Training",
  "CS402: Computer Communications and Networks"
];

// --- Components ---

const TypingAnimation = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 75 : 150, parseInt((Math.random() * 350).toString())));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, texts]);

  return (
    <span className="text-primary font-mono">
      {texts[index].substring(0, subIndex)}
      <span className="animate-pulse">|</span>
    </span>
  );
};

const SectionHeading = ({ children, subtitle }: { children: ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="h-1 bg-primary mt-4 rounded-full"
    />
  </div>
);

const GlassCard = ({ children, className }: { children: ReactNode; className?: string; key?: any }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={cn(
      "bg-card/30 backdrop-blur-xl border border-border/50 rounded-2xl overflow-hidden transition-all hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5",
      className
    )}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Background Effects */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-[30%] right-[10%] w-[20%] h-[20%] bg-purple-500/5 rounded-full blur-[80px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold tracking-tighter flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                P
              </div>
              <span className="hidden sm:block">Prakash.dev</span>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <Button size="sm" className="rounded-full">
                Resume <Download className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-muted-foreground hover:text-primary transition-colors"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-b border-border/50 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-4 text-base font-medium text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-lg transition-all"
                  >
                    {item.name}
                  </a>
                ))}
                <div className="pt-4 px-3">
                  <Button className="w-full rounded-xl">Resume <Download className="ml-2 w-4 h-4" /></Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/30 text-primary bg-primary/5 rounded-full">
                Available for opportunities
              </Badge>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                Hi, I'm <span className="text-primary">Prakash</span>
                <br />
                <TypingAnimation texts={["Software Developer", "Full Stack Web Developer", "CS Undergraduate"]} />
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
                Building scalable web applications and solving real-world problems through technology. 
                Passionate about clean code and user-centric design.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20" render={<a href="#contact" />}>
                  Get in Touch <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-border/50 hover:bg-muted/50" render={<a href="#projects" />}>
                  View Projects
                </Button>
              </div>
              
              <div className="mt-12 flex items-center gap-6">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Github className="w-6 h-6" />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden border border-white/10 bg-muted/30 backdrop-blur-sm group shadow-2xl">
                <img 
                  src={personalInfo.image} 
                  alt={personalInfo.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://picsum.photos/seed/prakash/800/800";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-3xl" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-pulse delay-700" />
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <SectionHeading subtitle="A brief overview of my professional journey and aspirations.">
            About Me
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-8">
            <GlassCard className="md:col-span-2 p-8">
              <h3 className="text-2xl font-semibold mb-4">Professional Summary</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {personalInfo.summary}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Location</p>
                    <p className="font-medium">{personalInfo.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Email</p>
                    <p className="font-medium truncate max-w-[150px]">{personalInfo.email}</p>
                  </div>
                </div>
              </div>
            </GlassCard>
            
            <GlassCard className="p-8 flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <GraduationCap className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{education[0].institution}</h3>
              <p className="text-muted-foreground mb-4">{education[0].degree}</p>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none">GPA: {education[0].gpa}</Badge>
                <Badge variant="outline">{education[0].duration}</Badge>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-muted/30">
          <SectionHeading subtitle="My professional work experience and internships.">
            Work Experience
          </SectionHeading>
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l-2 border-border/50 pb-12 last:pb-0"
              >
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                    <p className="text-primary font-medium flex items-center gap-2">
                      <Briefcase className="w-4 h-4" /> {exp.company}
                    </p>
                  </div>
                  <Badge variant="outline" className="w-fit h-fit py-1 px-3 border-border/50">
                    {exp.duration}
                  </Badge>
                </div>
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <ChevronRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <SectionHeading subtitle="The technologies and tools I use to bring ideas to life.">
            Technical Skills
          </SectionHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, idx) => (
              <GlassCard key={idx} className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    {skillGroup.icon}
                  </div>
                  <h3 className="font-bold text-lg">{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <Badge key={i} variant="secondary" className="bg-muted/50 hover:bg-primary/20 hover:text-primary transition-colors cursor-default border-none py-1.5 px-3">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
          
          <div className="mt-16">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
              <Award className="text-primary" /> Certifications
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 rounded-xl bg-muted/50 border border-border/50 flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium">{cert}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-muted/30">
          <SectionHeading subtitle="A selection of my recent work and personal projects.">
            Featured Projects
          </SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <GlassCard key={idx} className="group flex flex-col h-full">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://picsum.photos/seed/${project.title.toLowerCase().replace(/\s/g, '')}/800/600`;
                    }}
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button variant="secondary" size="sm" className="rounded-full" render={<a href={project.github} target="_blank" rel="noopener noreferrer" />}>
                      View Code <Github className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                    <a href={project.github} className="text-muted-foreground hover:text-primary transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] uppercase tracking-widest font-bold text-primary/70 bg-primary/5 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="outline" className="rounded-full px-8 border-border/50" render={<a href={personalInfo.github} target="_blank" rel="noopener noreferrer" />}>
              See More on GitHub <Github className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <SectionHeading subtitle="Have a question or want to work together? Feel free to reach out!">
            Get In Touch
          </SectionHeading>
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Contact Information</h3>
                <p className="text-muted-foreground">
                  I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Email Me</p>
                    <a href={`mailto:${personalInfo.email}`} className="font-medium hover:text-primary transition-colors">{personalInfo.email}</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Call Me</p>
                    <a href={`tel:${personalInfo.phone}`} className="font-medium hover:text-primary transition-colors">{personalInfo.phone}</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Location</p>
                    <p className="font-medium">{personalInfo.location}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="rounded-xl border-border/50 hover:bg-primary hover:text-primary-foreground transition-all" render={<a href={personalInfo.github} target="_blank" rel="noopener noreferrer" />}>
                  <Github className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-xl border-border/50 hover:bg-primary hover:text-primary-foreground transition-all" render={<a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" />}>
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-xl border-border/50 hover:bg-primary hover:text-primary-foreground transition-all" render={<a href={personalInfo.whatsapp} target="_blank" rel="noopener noreferrer" />}>
                  <MessageSquare className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <GlassCard className="lg:col-span-3 p-8">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Name</label>
                    <Input placeholder="John Doe" className="bg-background/50 border-border/50 h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Email</label>
                    <Input type="email" placeholder="john@example.com" className="bg-background/50 border-border/50 h-12 rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input placeholder="Project Inquiry" className="bg-background/50 border-border/50 h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea placeholder="How can I help you?" className="bg-background/50 border-border/50 min-h-[150px] rounded-xl resize-none" />
                </div>
                <Button className="w-full h-14 rounded-xl text-base font-bold shadow-lg shadow-primary/20">
                  Send Message <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </GlassCard>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border/50 bg-muted/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold tracking-tighter mb-2">Prakash.dev</p>
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Prakash Kommarajula. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex gap-4">
            <a href={personalInfo.github} className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
            <a href={personalInfo.linkedin} className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={personalInfo.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/40 group"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-background border border-border/50 px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Chat with me on WhatsApp
        </span>
      </motion.a>
    </div>
  );
}

