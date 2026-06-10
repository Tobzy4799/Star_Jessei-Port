"use client";

import { motion, useScroll, useTransform, Variants, AnimatePresence } from "framer-motion";
import Image from "next/image";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

// Animation variants with proper typing
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Smart description renderer (supports sub-headings)
function ProjectDescription({ text }: { text: string }) {
  const lines = text.split("\n").filter((l) => l.trim() !== "");

  return (
    <div className="mb-4 text-slate-600 leading-relaxed space-y-2">
      {lines.map((line, i) => {
        const isHeading = line.trim().endsWith(":");

        if (isHeading) {
          return (
            <h5 key={i} className="font-semibold text-slate-900 mt-3">
              {line}
            </h5>
          );
        }

        return <p key={i} dangerouslySetInnerHTML={{ __html: line }} />;
      })}
    </div>
  );
}

// Animated section wrapper with proper typing
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeInUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Project card with hover effect
function ProjectCard({
  project,
  index,
}: {
  project: {
    title: string;
    type: string;
    desc: string;
    stackArray?: string[];
    demo: string;
    repo: string;
  };
  index: number;
}) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group text-slate-700 border-1 rounded-2xl border-pink-100 bg-gradient-to-r from-pink-400 to-pink-300 p-6 shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="mb-3 flex items-center justify-between ">
        <h4 className="text-xl text-indigo-900 font-bold group-hover:text-indigo-950 transition-colors">
          {project.title}
        </h4>
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + index * 0.1 }}
          className={`rounded-full px-3 py-1 text-xs font-medium ${project.type === "Web3"
            ? "bg-white/60 text-indigo-900"
            : "bg-white/60 text-indigo-600"
            }`}
        >
          {project.type}
        </motion.span>
      </div>
      <ProjectDescription text={project.desc} />

      <div className="flex gap-4">
        <motion.a
          href={project.demo}
          className="inline-flex items-center gap-1 text-sm font-medium text-indigo-900 hover:text-indigo-950"
          whileHover={{ x: 4 }}
        >
          X Profile →
        </motion.a>
        <motion.a
          href={project.repo}
          className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:text-indigo-950"
          whileHover={{ x: 4 }}
        >

        </motion.a>
      </div>
    </motion.article>
  );
}

// Skill badge
function SkillBadge({ skill, index }: { skill: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.1, y: -2 }}
      className="inline-block rounded-lg bg-pink-200 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:shadow-md cursor-default transition-shadow"
    >
      {skill}
    </motion.span>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleNavClick = (id: string) => {
    setMenuOpen(false);

    // wait for menu animation to close
    setTimeout(() => {
      const el = document.getElementById(id);

      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 250);
  };
  const { scrollYProgress } = useScroll();

  const navBg = useTransform(scrollYProgress, [0, 0.1], ["#F9D5FF", "#700A5D"]);

  // Pink-to-Sky Aurora palette
  const palettes = {
    aurora: [
      "linear-gradient(to bottom, #700A5D 0%, #9D177B 40%, #38BDF8 100%)",
      "linear-gradient(to bottom, #700A5D 0%, #C026D3 50%, #0EA5E9 100%)",
      "linear-gradient(to bottom, #700A5D 0%, #A21CAF 45%, #7DD3FC 100%)",
    ],
  };
  const activePalette = palettes.aurora;

  const pageBg = useTransform(scrollYProgress, [0, 0.5, 1], activePalette);

  const skills: Record<string, string[]> = {
    "Content creation": ["Threads", "Storytelling", "Educational Post", "Articles", "Video Editing", "Educative videos"],
    "Event Hosting": ["IRL Events", "Media Strategist"]
  };

  const projects = [
    {
      title: "Wallet Connect",
      type: "WEB3",
      desc: `I created educational and community-focused content, 
      especially around onboarding users to WalletConnect Pay and 
      helping them understand how to use it easily.

My Contents: 
<a href="https://x.com/starjessei_web3/status/2046461703081033759?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (1) →</a> 
<a href="https://x.com/starjessei_web3/status/2056972414819418298?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (2) →</a>
<a href="https://x.com/starjessei_web3/status/2042467819120472562?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (3) →</a> 
<a href="https://x.com/starjessei_web3/status/2036701521757253941?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (4) →</a> 
<a href="https://x.com/starjessei_web3/status/2018584100295061987?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (5) →</a> 
<a href="https://x.com/starjessei_web3/status/2013509876270387487?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (6) →</a>
<a href="https://x.com/starjessei_web3/status/2063852234400514078?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (7) →</a>  

`,
      stackArray: [],
      demo: "https://x.com/WalletConnect",
      repo: "",
    },
    {
      title: "MetaMask",
      type: "WEB3",
      desc: `As the Regional Ambassador for MetaMask in Owerri, Imo State, I organized and hosted the first-ever MetaMask Builder Night in Owerri city. 

The event attracted over 70+
registrations and 40+ attendees, while also providing hands-on onboarding for new users who were creating and using a MetaMask wallet for the first time.

My Contents: 
<a href="https://x.com/starjessei_web3/status/2030907435649577011?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (1) →</a> 
<a href="https://x.com/Starjessei_web3/status/2030343698341339244/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (2) →</a> 
<a href="https://x.com/Starjessei_web3/status/2030933441026404826/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (3) →</a> 

`,
      stackArray: [],
      demo: "https://x.com/MetaMask",
      repo: "",
    },
    {
      title: "Cleva",
      type: "WEB3",
      desc: `I created content focused on onboarding Africans, especially Nigerians, to the Cleva app, 
      helping them understand how to receive and manage global USD payments easily without stress.

My Contents: 
<a href="https://x.com/starjessei_web3/status/2061315810581192881?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (1) →</a> 
<a href="https://x.com/starjessei_web3/status/2058779643243614652?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (2) →</a> 

`,
      stackArray: [],
      demo: "https://x.com/clevabanking?s=21",
      repo: "",
    },
    {
      title: "BitRobot Network",
      type: "WEB3",
      desc: `I created content around robotics and onboarding users to TeleArms, 
      turning complex technology into relatable stories that sparked curiosity and encouraged users to explore the platform.

My Content: 
<a href="https://x.com/Starjessei_web3/status/2041018944471896258/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (1) →</a>
<a href="https://x.com/Starjessei_web3/status/2043555362154930214/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (2) →</a>  

`,
      stackArray: [],
      demo: "https://x.com/BitRobotNetwork",
      repo: "",
    },
    {
      title: "Roxom",
      type: "WEB3",
      desc: `I created storytelling-driven content that introduced the platform to a wider audience, resulting in increased understanding and onboarding of over 20+ users to the platform.
    

My Content: 
<a href="https://x.com/Starjessei_web3/status/2042106954156290226/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (1) →</a>
<a href="https://x.com/Starjessei_web3/status/2039206131554230748/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (2) →</a>
<a href="https://x.com/Starjessei_web3/status/2044660453234634999/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (3) →</a>
<a href="https://x.com/starjessei_web3/status/2047541768627843458?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (4) →</a> 

`,
      stackArray: [],
      demo: "https://x.com/Roxom",
      repo: "",
    },
    {
      title: "Ranest (Superteam bounty)",
      type: "WEB3",
      desc: `I participated in a content bounty on storytelling and campaign creation around making global payments easier for freelancers. 

My submission was well-received and I placed 4th overall.

My Content: 
<a href="https://x.com/Starjessei_web3/status/2036061007131312227/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (1) →</a> 
<a href="https://x.com/superteamng/status/2041619614304759890?s=46" target="_blank" class="text-indigo-900 hover:underline">Proof →</a>
`,
      stackArray: [],
      demo: " https://x.com/raenestapp?s=21",
      repo: "",
    },
    {
      title: "Kiichain",
      type: "WEB3",
      desc: `I created both video and written content to break down what the project is all about and clearly communicate its value in a simple, engaging way.

My Contents: 
<a href="https://x.com/Starjessei_web3/status/2062762588073566336/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (1) →</a> 
<a href="https://x.com/starjessei_web3/status/2033589704373764150?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (2) →</a>
<a href="https://x.com/starjessei_web3/status/2062037027772670292?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (3) →</a> 
<a href="https://x.com/Starjessei_web3/status/2041386968446112034/video/1?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (4) →</a> 
<a href="https://x.com/starjessei_web3/status/2051527515697508810?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (5) →</a> 
<a href="https://x.com/starjessei_web3/status/2042515165011173804?s=46" target="_blank" class="text-indigo-900 hover:underline">watch (6) →</a>
  

`,
      stackArray: [],
      demo: "https://x.com/kiichainio?s=21",
      repo: "",
    },


  ];

  const experience = [
    {
      role: "Content Creation & Community Growth",
      company: "Freelance / Independent",
      period: "2024 - Present",
      points: [
        "Created video and written content for Web3 brands and projects across multiple ecosystems.",
        "Developed storytelling-driven campaigns that increased awareness, engagement, and user onboarding.",
        "Simplified complex concepts into relatable content for diverse audiences.",
        "Collaborated with communities to drive participation, growth, and adoption."
      ],
    },
    {
      role: "Ambassadorships",
      company: "Multiple Web3 Projects",
      period: "2024 - Present",
      points: [
        "Created promotional and educational content to bring awareness and user understanding",
        "Supported community growth through consistent content and engagement",
        "Helped translate technical features to content users can easily understand"
      ],
    },
    {
      role: "Event Hosting",
      company: "Meet Ups",
      period: "2024 - Present",
      points: [
        "Hosted and facilitated Web3 community events and educational sessions.",
        "Led user onboarding activities, helping newcomers navigate tools and platforms.",
        "Organized interactive discussions that encouraged learning, networking, and community participation.",
      ],
    },

  ];

  return (
    <motion.main style={{ background: pageBg }} className="text-slate-900">
      {/* Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-400 to-pink-700 origin-left z-[60]"
      />

      {/* Navbar */}
      <motion.header
        style={{ backgroundColor: navBg }}
        className="sticky top-0 z-50 border-b border-pink-200/50 backdrop-blur-md"
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <motion.a
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-bold bg-gradient-to-r from-pink-400 to-pink-700 bg-clip-text text-transparent"
          >
            STARWORKS
          </motion.a>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden gap-8 text-sm font-medium md:flex"
          >
            {["About", "Skills", "Projects", "Experience", "Contact"].map(
              (item) => (
                <motion.button
                  key={item}
                  onClick={() => handleNavClick(item.toLowerCase())}
                  className="text-pink-600 hover:text-pink-500 transition-colors relative group"
                  whileHover={{ y: -2 }}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 group-hover:w-full transition-all duration-300" />
                </motion.button>
              ),
            )}
          </motion.div>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-pink-700"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-pink-200/40"
            >
              <div className="flex flex-col items-center gap-6 py-6">
                {["About", "Skills", "Projects", "Experience", "Contact"].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => handleNavClick(item.toLowerCase())}
                      className="text-pink-500 font-medium hover:text-pink-600 transition"
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-pink-300" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center"
          >
            <motion.div variants={scaleIn} className="relative mb-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 to-pink-700 blur-2xl opacity-30 animate-pulse" />
              <Image
                src="/starjessei.jpg"
                alt="Profile"
                width={280}
                height={280}
                priority
                className="relative h-70 w-70 rounded-full border-4 border-pink-700 object-cover shadow-xl"
              />
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl font-extrabold md:text-6xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-pink-700"
            >
              STAR JESSEI
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-2xl text-xl text-slate-700 leading-relaxed"
            >
              Registered Nurse | Web3 Video Content Creator | Storyteller | Content Writer <br />
              Helping projects and brands turn ideas into engaging content that connects, educates, and converts.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-xl border-2 border-slate-200 bg-pink-400 px-8 py-4 font-semibold hover:border-pink-800 hover:bg-pink-700 transition-colors"
              >
                View Projects
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-6 h-10 border-2 border-pink-300 rounded-full flex justify-center"
            >
              <div className="w-1.5 h-3 bg-pink-400 rounded-full mt-2" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-pink-200 to-pink-300">
        <div className="mx-auto max-w-5xl px-6">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8">
              <span className="bg-gradient-to-r from-pink-600 to-pink-900 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                  Beyond being a Registered Nurse, I am someone who genuinely enjoys discovering new projects, learning how they work, and finding creative ways to share them with others.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                  What started as curiosity about Web3 turned into a passion for creating content that helps people understand, trust, and engage with projects.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                  I love turning complex ideas into simple stories, building communities, and helping great products get the attention they deserve.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                  I am always open to working with Web3 projects, brands, and communities that want to communicate better and grow their presence.
                </p>

              </div>
              <motion.div
                initial={{ opacity: 0, rotateY: 90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-pink-100 to-pink-400 rounded-2xl p-6"
              >
                <h4 className="text-lg font-semibold mb-3 text-indigo-600">
                  Quick Facts
                </h4>
                <ul className="space-y-4 text-sm text-slate-700">
                  <li>📍 Based in Lagos, Nigeria</li>
                  <li>💼 2+ Years Experience</li>
                  <li>🔗 Platform: X, Discord, LinkedIn and Telgram</li>
                  <li>🔗 Core areas: content creator, irl event host, content writer</li>
                </ul>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-24 bg-gradient-to-br from-pink-200 to-pink-300"
      >
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12 text-center">
              <span className="bg-gradient-to-r from-pink-600 to-pink-900 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-2"
          >
            {Object.entries(skills).map(([group, list], idx) => (
              <motion.div
                key={group}
                variants={slideInLeft}
                custom={idx}
                className="bg-pink-400 rounded-2xl p-6 shadow-sm border border-pink-100"
              >
                <h3 className="text-lg text-indigo-700 font-semibold mb-4 capitalize flex items-center gap-2">
                  {group === "Content"}
                  {group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((skill, i) => (
                    <SkillBadge key={skill} skill={skill} index={i} />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-gradient-to-br from-pink-200 to-pink-300">
        <div className="mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4 text-center">
              <span className="bg-gradient-to-r from-pink-600 to-pink-900 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-center text-slate-700 mb-12 max-w-2xl mx-auto">
              A selection of what i do in the space
            </p>
          </AnimatedSection>

          <div className="grid gap-8 md:grid-cols-2 ">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-24 bg-gradient-to-br from-pink-200 to-pink-300"
      >
        <div className="mx-auto max-w-5xl px-6">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12">
              <span className="bg-gradient-to-r from-pink-600 to-pink-900 bg-clip-text text-transparent">
                Work Experience
              </span>
            </h2>
          </AnimatedSection>

          <div className="space-y-8">
            {experience.map((job, idx) => (
              <motion.div
                key={job.role}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-8 border-l-2 border-pink-600"
              >
                <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-gradient-to-r from-pink-600 to-pink-900" />
                <div className="bg-gradient-to-r from-pink-400 to-pink-300 rounded-2xl p-6 shadow-sm border border-pink-100">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-xl text-indigo-900 font-bold">{job.role}</h4>
                    <span className="text-sm text-indigo-900 font-medium bg-indigo-50 px-3 py-1 rounded-full">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-slate-900 mb-4">{job.company}</p>
                  <ul className="space-y-2">
                    {job.points.map((point, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex gap-2 text-slate-700"
                      >
                        <span className="text-pink-900 mt-1">▹</span>
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-pink-200 to-pink-300">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-pink-600 to-pink-900 bg-clip-text text-transparent">
                Let us Connect
              </span>
            </h2>
            <p className="text-slate-700 mb-8 max-w-xl mx-auto">
              Whether it’s creating content, telling compelling stories, onboarding users, or growing communities, I bring creativity, authenticity, and results to every project I work on.

              Ready to work together?

              Let’s turn your vision into content that connects, engages, and delivers results.
            </p>
          </AnimatedSection>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <motion.a
              href="mailto:starjessei326@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-pink-900 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-shadow"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <p className="text-indigo-900">starjessei326@gmail.com</p>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center gap-6"
          >
            {[
              {
                name: "Telegram",
                url: "https://t.me/Starjessei_web3",
                icon: "M22 4.01a2 2 0 00-2.49-1.94L2 9.55a2 2 0 00-.11 3.69l4.69 2.2 2.22 5.48a2 2 0 001.3 1.13 2 2 0 001.83-.46l2.26-2.21 4.69 3.52a2 2 0 003.4-1.88l-3.88-18.05A2 2 0 0022 4.01z",
              },
              {
                name: "X (Twitter)",
                url: "https://x.com/Starjessei_web3",
                icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
              },
              {
                name: "LinkedIn",
                url: " https://www.linkedin.com/in/jessica-ezinne?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
                icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
              },
            ].map((social, i) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-2 text-slate-600 hover:text-pink-600 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-pink-300 flex items-center justify-center hover:bg-pink-100 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.icon} />
                  </svg>
                </div>
                <span className="text-sm">{social.name}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="border-t border-slate-200 py-8 text-center text-sm text-slate-700 bg-pink-400"
      >
        <p>
          © {new Date().getFullYear()} STAR JESSEI. || All Rights Reserved
        </p>
      </motion.footer>
    </motion.main>
  );
}