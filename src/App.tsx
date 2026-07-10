/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  Terminal, 
  Cpu, 
  Database, 
  Award, 
  User, 
  Mail, 
  Phone, 
  Github, 
  Linkedin, 
  FileText, 
  Download, 
  Code, 
  Play, 
  X, 
  CheckCircle2, 
  Layers, 
  Check, 
  Compass,
  ArrowDown
} from 'lucide-react';

import { MILESTONES, SKILLS, EXPERIENCE_CARD_DATA, PROJECTS, ACHIEVEMENTS } from './data';
import { SkillDetails, ProjectDetails } from './types';

// 3D Canvas lazy-load or wrapper imports
import LenisScroll from './components/LenisScroll';
import HeroCanvas from './components/HeroCanvas';
import JourneyCanvas from './components/JourneyCanvas';
import ServerCanvas from './components/ServerCanvas';
import SkillsGalaxy from './components/SkillsGalaxy';
import TrophyCanvas from './components/TrophyCanvas';
import BackgroundCode from './components/BackgroundCode';

export default function App() {
  // Timeline Active Step
  const [activeStep, setActiveStep] = useState(0);

  // Experience Server Decoupling progress
  const [serverScroll, setServerScroll] = useState(0);
  const experienceRef = useRef<HTMLDivElement>(null);

  // Skill selected details for popup
  const [selectedSkill, setSelectedSkill] = useState<SkillDetails | null>(null);

  // Project selected details for modal
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(null);

  // Interactive Resume Compiler Terminal State
  const [compilingResume, setCompilingResume] = useState(false);
  const [resumeTerminalLogs, setResumeTerminalLogs] = useState<string[]>([]);

  // Contact Terminal Form State
  const [terminalCommand, setTerminalCommand] = useState('');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    'Welcome to Akshita\'s secure terminal connection.',
    'Type "help" to see list of operational commands.'
  ]);

  // Conventional contact form backup state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Calculate experience section scroll progress for 3D server parting
  useEffect(() => {
    const handleScroll = () => {
      if (!experienceRef.current) return;
      const rect = experienceRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far we are scrolled through the experience section
      // 0 when top is at center, 1 when bottom is at center
      const elementHeight = rect.height;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / (elementHeight - windowHeight)));
      setServerScroll(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Resume compiler simulator trigger
  const runResumeCompiler = () => {
    if (compilingResume) return;
    setCompilingResume(true);
    setResumeTerminalLogs([]);

    const logLines = [
      'Establishing connection to sbi-support-main...',
      'Source located: /home/akshita/records/academic_career_v2.db',
      'Executing: gcc -O3 compile_sarda_resume.c -o sarda_resume_bin',
      '[INFO] Parsing educational records (B.Sc IT 2021)...',
      '[INFO] Reconciling programming profiles: [SQL, Linux, Java, Unix]...',
      '[INFO] Validating TCS credentials: ID #763321...',
      '[INFO] Extracting live support incidents & SLA compliance (99.9%)...',
      '[SUCCESS] All verification tests passed. Formatting output pdf...',
      'Bundled document output: Akshita_Sarda_Resume.pdf',
      'Download initiated. Connection safely closed.'
    ];

    let delay = 0;
    logLines.forEach((line, index) => {
      setTimeout(() => {
        setResumeTerminalLogs(prev => [...prev, line]);
        if (index === logLines.length - 1) {
          // Open mock download
          setTimeout(() => {
            setCompilingResume(false);
            window.print(); // Offers print/save dialog beautifully
          }, 800);
        }
      }, delay);
      delay += 400;
    });
  };

  // Terminal contact form handler
  const handleTerminalCommand = (e: FormEvent) => {
    e.preventDefault();
    const cmd = terminalCommand.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];
    if (cmd === 'help') {
      response = [
        `> ${terminalCommand}`,
        'Available commands:',
        '  info     - Get summary of Akshita Sarda\'s IT profile',
        '  skills   - List all core operational systems',
        '  uptime   - Query database status metrics',
        '  clear    - Clear system terminal screen',
        '  ping     - Verify server network delay'
      ];
    } else if (cmd === 'info') {
      response = [
        `> ${terminalCommand}`,
        'SYSTEM ENGINEER: Akshita Sarda',
        'SPECIALIZATION : SBI Core Banking Support Specialist',
        'FIRM           : Tata Consultancy Services (TCS)',
        'SLA TRACKER    : 99.99% critical batch uptime maintained'
      ];
    } else if (cmd === 'skills') {
      response = [
        `> ${terminalCommand}`,
        'CORE SKILLS INSTALLED:',
        '  [SQL: 95%]   [Linux: 90%]   [Unix: 88%]   [Shell: 90%]',
        '  [Autosys: 92%] [Java: 80%]  [IncidentMgmt: 95%] [Banking: 92%]'
      ];
    } else if (cmd === 'uptime') {
      response = [
        `> ${terminalCommand}`,
        'NODE: sbi-prod-cluster-01',
        'STATUS: EXCELLENT (Operational)',
        'EOD SEQUENCE STATUS: Complete / Discrepancies Resolved (0)'
      ];
    } else if (cmd === 'ping') {
      response = [
        `> ${terminalCommand}`,
        '64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=1.04 ms',
        '64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.98 ms',
        'Connection is stable. Secure link online.'
      ];
    } else if (cmd === 'clear') {
      setTerminalOutput([]);
      setTerminalCommand('');
      return;
    } else {
      response = [
        `> ${terminalCommand}`,
        `Command not found: "${terminalCommand}". Type "help" for instructions.`
      ];
    }

    setTerminalOutput(prev => [...prev, ...response]);
    setTerminalCommand('');
  };

  const handleBackupSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactName('');
      setContactEmail('');
      setContactMsg('');
    }, 4000);
  };

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-neon-blue selection:text-slate-900 bg-[#050816]">
      <LenisScroll />

      {/* FIXED GLASS NAVIGATION BAR */}
      <nav className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neon-blue to-neon-purple flex items-center justify-center font-display font-bold text-slate-900 shadow-md box-glow-blue select-none">
            AS
          </div>
          <span className="font-display font-bold tracking-wider text-white hidden sm:inline-block">
            AKSHITA SARDA
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#hero" className="hover:text-neon-blue transition-colors">Hero</a>
          <a href="#journey" className="hover:text-neon-blue transition-colors">Journey</a>
          <a href="#experience" className="hover:text-neon-blue transition-colors">Experience</a>
          <a href="#skills" className="hover:text-neon-blue transition-colors">Skills</a>
          <a href="#projects" className="hover:text-neon-blue transition-colors">Projects</a>
          <a href="#achievements" className="hover:text-neon-blue transition-colors">Awards</a>
          <a href="#about" className="hover:text-neon-blue transition-colors">About</a>
          <a href="#contact" className="hover:text-neon-blue transition-colors">Contact</a>
        </div>
        <button 
          onClick={runResumeCompiler}
          className="relative px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider text-neon-blue border border-neon-blue/30 overflow-hidden group hover:border-neon-blue transition-all cursor-pointer shadow-sm shadow-neon-blue/10 flex items-center gap-1.5"
        >
          <span className="absolute inset-0 w-full h-full bg-neon-blue/5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
          <Download className="w-3.5 h-3.5 animate-pulse" />
          Resume
        </button>
      </nav>

      {/* --------------------------------------------------------
          SECTION 1 — HERO
          -------------------------------------------------------- */}
      <section id="hero" className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-12 pt-20 overflow-hidden bg-radial-hero">
        <HeroCanvas />

        {/* Hero Copy overlay */}
        <div className="relative z-10 text-center max-w-4xl mt-12 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/80 border border-white/5 shadow-inner mb-6 text-xs text-neon-cyan/90 font-mono tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping" />
            SECURE PORTAL ONLINE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            className="font-display text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white mb-2 leading-none"
          >
            Akshita <span className="bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple bg-clip-text text-transparent">Sarda</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-mono text-sm sm:text-lg md:text-xl text-slate-300 tracking-widest uppercase mb-1 flex items-center gap-2"
          >
            System Engineer <span className="text-neon-purple">•</span> TCS Support specialist
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xs sm:text-sm text-slate-400 font-mono tracking-wide max-w-xl text-center mb-8"
          >
            Managing enterprise SBI Core Banking production environments. Optimizing high-scale databases and automating critical overnight batches.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#journey"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-slate-900 font-bold uppercase tracking-wider text-xs shadow-lg box-glow-blue hover:scale-[1.03] transition-all text-center"
            >
              Explore Journey
            </a>
            <button
              onClick={runResumeCompiler}
              className="px-8 py-3.5 rounded-xl bg-slate-950/80 border border-white/10 hover:border-neon-blue/30 text-white font-semibold uppercase tracking-wider text-xs hover:bg-slate-900 transition-all flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-neon-blue" />
              Download Resume
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Scroll to begin</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-neon-blue" />
          </motion.div>
        </div>
      </section>

      {/* --------------------------------------------------------
          SECTION 2 — MY JOURNEY
          -------------------------------------------------------- */}
      <section id="journey" className="relative py-24 md:py-32 w-full overflow-hidden border-t border-white/5 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Section title */}
          <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-neon-blue uppercase tracking-widest mb-2 flex items-center gap-2">
                <Compass className="w-4 h-4" /> 01 / Career Vector
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase text-white">
                My <span className="bg-gradient-to-r from-neon-blue to-neon-cyan bg-clip-text text-transparent">Journey</span>
              </h2>
            </div>
            <p className="text-slate-400 font-mono text-xs md:text-sm max-w-md">
              Scroll downward to witness the morphing 3D telemetry tracking my academic accomplishments and transition to core enterprise support.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
            
            {/* STICKY 3D CANVAS (Left side) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 h-[350px] lg:h-[500px] w-full glass-panel border border-white/5 rounded-2xl p-4 overflow-hidden shadow-2xl flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-white/5 pb-2">
                <span>STAGE RECONSTRUCTION ENGINE</span>
                <span className="text-neon-blue animate-pulse">ACTIVE</span>
              </div>
              
              <JourneyCanvas activeStep={activeStep} />

              <div className="flex items-center justify-between border-t border-white/5 pt-2 font-mono text-[10px]">
                <span className="text-slate-400">GEOMETRY MORPH STATE:</span>
                <span className="text-neon-cyan font-bold uppercase">
                  {activeStep === 0 && 'Academic Stack (Books)'}
                  {activeStep === 1 && 'Graduation (Academic Cap)'}
                  {activeStep === 2 && 'Skill Framework (Laptop)'}
                  {activeStep === 3 && 'TCS SBI Unit (Bank Column)'}
                  {activeStep === 4 && 'Production Engine (Data Core)'}
                </span>
              </div>
            </div>

            {/* VERTICAL TIMELINE (Right side) */}
            <div className="lg:col-span-7 relative pl-8 md:pl-16">
              
              {/* Glowing vertical line track */}
              <div className="absolute left-[3px] md:left-[35px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-neon-blue via-neon-purple to-neon-cyan/20 rounded-full shadow-inner">
                {/* Scroll track slider */}
                <div 
                  className="absolute left-[-1px] w-[4px] h-32 bg-neon-blue rounded-full timeline-line-glow transition-all duration-300"
                  style={{ top: `${(activeStep / (MILESTONES.length - 1)) * 80}%` }}
                />
              </div>

              {MILESTONES.map((item, index) => {
                const isActive = activeStep === index;

                return (
                  <motion.div
                    key={item.id}
                    onViewportEnter={() => {
                      setActiveStep(index);
                    }}
                    viewport={{ amount: 0.6 }}
                    className="relative mb-16 md:mb-24 last:mb-0"
                  >
                    {/* Circle Node Indicator */}
                    <div 
                      className={`absolute left-[-35px] md:left-[-3px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 transform -translate-x-1/2 z-10 ${
                        isActive 
                          ? 'bg-neon-blue text-slate-900 border-2 border-white scale-110 box-glow-blue' 
                          : 'bg-slate-900 border border-slate-700 text-slate-400'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </div>

                    {/* Content Card */}
                    <div 
                      className={`p-6 md:p-8 rounded-2xl glass-panel border transition-all duration-500 flex flex-col gap-4 ${
                        isActive 
                          ? 'border-neon-blue/30 bg-slate-950/60 shadow-xl shadow-neon-blue/5' 
                          : 'border-white/5 hover:border-white/10 opacity-60'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span className={`font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                          item.type === 'education' ? 'bg-neon-blue/15 text-neon-blue' :
                          item.type === 'tech' ? 'bg-neon-purple/15 text-neon-purple' :
                          'bg-neon-cyan/15 text-neon-cyan'
                        }`}>
                          {item.year}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500 tracking-wider">
                          INDEX_0{index} // {item.type.toUpperCase()}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="font-mono text-xs text-neon-cyan">
                          {item.institution}
                        </p>
                      </div>

                      <p className="text-slate-300 text-sm leading-relaxed">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                        {item.skills.map(s => (
                          <span 
                            key={s} 
                            className="font-mono text-[10px] px-2.5 py-1 rounded bg-slate-900 border border-white/5 text-slate-400"
                          >
                            #{s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------
          SECTION 3 — EXPERIENCE
          -------------------------------------------------------- */}
      <section 
        id="experience" 
        ref={experienceRef}
        className="relative py-24 md:py-32 w-full border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-neon-purple uppercase tracking-widest mb-2 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> 02 / Operational Capabilities
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase text-white">
                Technical <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">Operations</span>
              </h2>
            </div>
            <p className="text-slate-400 font-mono text-xs md:text-sm max-w-md">
              As you scroll past, watch the server racks separate to represent high-availability clusters and load-balancers revealing my operational checklists.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* SERVER RACK 3D WINDOW */}
            <div className="h-[400px] md:h-[500px] w-full glass-panel border border-white/5 rounded-2xl relative overflow-hidden flex flex-col justify-between p-4 shadow-2xl">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-white/5 pb-2">
                <span>CLUSTER DECOUPLING MATRIX</span>
                <span className="text-neon-purple font-bold">X_SEPARATION: {(serverScroll * 100).toFixed(0)}%</span>
              </div>

              <ServerCanvas scrollProgress={serverScroll} />

              <div className="flex items-center justify-between text-[10px] font-mono border-t border-white/5 pt-2">
                <span className="text-slate-400">SBI LIVE TRANSACTION STREAM</span>
                <span className="text-neon-cyan font-bold">STATUS: BALANCED</span>
              </div>
            </div>

            {/* EXP INDEX CONTENT */}
            <div className="flex flex-col gap-6">
              <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-3">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-neon-blue" />
                  SBI Core Banking Command Support
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Supporting TCS operational tasks on SBI’s Core Transaction clusters. Managing data validations, incident bridges, batch completions, and continuous performance testing.
                </p>
              </div>

              {/* BENTO-STYLE SMALL CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {EXPERIENCE_CARD_DATA.slice(0, 4).map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className="p-5 rounded-xl glass-panel border border-white/5 hover:border-neon-purple/30 transition-all duration-300 flex flex-col gap-2 relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-neon-purple/5 to-transparent rounded-bl-full pointer-events-none" />
                    <span className="font-mono text-[9px] text-neon-cyan uppercase tracking-wider">{item.metrics}</span>
                    <h4 className="font-display font-bold text-white text-base group-hover:text-neon-purple transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* SECONDARY ROW OF EXPERIENCE ELEMENTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {EXPERIENCE_CARD_DATA.slice(4).map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="p-5 rounded-xl glass-panel border border-white/5 hover:border-neon-blue/30 transition-all duration-300 flex flex-col justify-between min-h-[140px]"
              >
                <div>
                  <h4 className="font-display font-bold text-white text-sm mb-1">{item.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-neon-cyan">
                  <span>METRIC TRACKER</span>
                  <span>{item.metrics}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --------------------------------------------------------
          SECTION 4 — SKILLS
          -------------------------------------------------------- */}
      <section id="skills" className="relative py-24 md:py-32 w-full border-t border-white/5 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-neon-cyan uppercase tracking-widest mb-2 flex items-center gap-2">
                <Database className="w-4 h-4" /> 03 / Cosmic Skills
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase text-white">
                Core <span className="bg-gradient-to-r from-neon-cyan to-neon-blue bg-clip-text text-transparent">Galaxy</span>
              </h2>
            </div>
            <p className="text-slate-400 font-mono text-xs md:text-sm max-w-md">
              Each orb represents a technical system orbiting the core bank network. Hover to enlarge, and click to inspect complete real-time production usage logs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* GALAXY CANVAS INTERACTIVE (Left 7-columns) */}
            <div className="lg:col-span-7 rounded-2xl glass-panel border border-white/5 p-4 relative flex flex-col justify-between min-h-[450px]">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-white/5 pb-2">
                <span>INTERACTIVE 3D SOLAR RAYCASTER</span>
                <span className="text-neon-cyan animate-pulse">CLICKABLE NODE NETWORK</span>
              </div>

              <SkillsGalaxy onSelectSkill={(name) => {
                const found = SKILLS.find(s => s.name.toLowerCase() === name.toLowerCase());
                if (found) setSelectedSkill(found);
              }} />

              <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 justify-end border-t border-white/5 pt-2">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-neon-cyan" /> DB
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-neon-blue" /> OS
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-neon-purple" /> Operations
                </div>
              </div>
            </div>

            {/* STATIC SKILLS REVEALER / FALLBACK (Right 5-columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4">
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-neon-cyan" />
                  Systems Index
                </h3>
                <p className="text-slate-300 text-xs">
                  Click a sphere on the left to extract details, or scroll through the standard flat directories below:
                </p>

                {/* FLAT ACCORDION TILES */}
                <div className="flex flex-col gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                  {SKILLS.map((skill) => (
                    <button
                      key={skill.name}
                      onClick={() => setSelectedSkill(skill)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all font-mono text-xs ${
                        selectedSkill?.name === skill.name
                          ? 'bg-slate-900 border-neon-cyan/40 text-neon-cyan'
                          : 'bg-slate-950/50 border-white/5 hover:border-white/10 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          skill.category === 'database' ? 'bg-neon-cyan' :
                          skill.category === 'os-shell' ? 'bg-neon-blue' :
                          skill.category === 'programming' ? 'bg-neon-purple' : 'bg-neon-pink'
                        }`} />
                        <span>{skill.name}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[10px] text-slate-500 uppercase">{skill.useCase}</span>
                        <span className="font-bold text-white bg-slate-900 px-2 py-0.5 rounded">{skill.level}%</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* LIVE REVEAL CARD */}
              <div className="p-6 rounded-2xl glass-panel border border-neon-cyan/10 bg-[#091522]/30 flex flex-col gap-3 min-h-[160px] justify-center">
                {selectedSkill ? (
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-white text-lg">{selectedSkill.name}</span>
                      <span className="font-mono text-xs bg-neon-cyan/15 text-neon-cyan px-2.5 py-0.5 rounded-full uppercase">
                        {selectedSkill.category}
                      </span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-neon-cyan h-full transition-all duration-1000" style={{ width: `${selectedSkill.level}%` }} />
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed">{selectedSkill.description}</p>
                    <div className="text-[11px] font-mono text-slate-400 mt-1">
                      <span className="text-neon-cyan">Support Logs:</span> {selectedSkill.experience}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Code className="w-8 h-8 text-slate-600 mx-auto mb-2 animate-bounce" />
                    <span className="text-xs font-mono text-slate-500">Click a node to query details.</span>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------
          SECTION 5 — PROJECTS
          -------------------------------------------------------- */}
      <section id="projects" className="relative py-24 md:py-32 w-full border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-neon-purple uppercase tracking-widest mb-2 flex items-center gap-2">
                <Terminal className="w-4 h-4" /> 04 / Enterprise Projects
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase text-white">
                Operations <span className="bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-blue bg-clip-text text-transparent">Logbook</span>
              </h2>
            </div>
            <p className="text-slate-400 font-mono text-xs md:text-sm max-w-md">
              Real engineering solutions deployed under high priority workloads, built to protect and validate State Bank of India core transactions.
            </p>
          </div>

          {/* PROJECT GLASS CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -8, rotateZ: index % 2 === 0 ? 0.5 : -0.5 }}
                className="rounded-2xl glass-panel border border-white/5 p-6 md:p-8 flex flex-col justify-between min-h-[380px] shadow-lg relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-neon-blue/5 to-transparent rounded-bl-full pointer-events-none" />
                
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                    <span>{project.category}</span>
                    <span>_REF_0{index + 1}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-4">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="flex items-center justify-between text-xs font-mono text-neon-cyan bg-slate-900/80 px-3 py-2 rounded-xl mb-4">
                    <span>IMPACT:</span>
                    <span className="font-bold">{project.metrics}</span>
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 rounded-xl border border-white/10 hover:border-neon-cyan/50 hover:bg-neon-cyan/5 text-white font-semibold text-xs tracking-wider transition-all uppercase flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Query Records
                    <Play className="w-3 h-3 fill-white text-white" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------
          SECTION 6 — ACHIEVEMENTS
          -------------------------------------------------------- */}
      <section id="achievements" className="relative py-24 md:py-32 w-full border-t border-white/5 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-neon-pink uppercase tracking-widest mb-2 flex items-center gap-2">
                <Award className="w-4 h-4" /> 05 / Commendations
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase text-white">
                Futuristic <span className="bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent">Trophy Room</span>
              </h2>
            </div>
            <p className="text-slate-400 font-mono text-xs md:text-sm max-w-md">
              Peer-recognized excellence awarded for structural agility and critical problem resolution during global banking platform transformations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* 3D TROPHY SPACE (Left 7-Columns) */}
            <div className="lg:col-span-7 h-[380px] md:h-[450px] w-full glass-panel border border-white/5 rounded-2xl relative overflow-hidden flex flex-col justify-between p-4 shadow-2xl">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-white/5 pb-2">
                <span>RECONSTRUCTED CRISTAL Awards</span>
                <span className="text-neon-pink font-bold animate-pulse">REFRACTOR ON</span>
              </div>

              <TrophyCanvas />

              <div className="flex items-center justify-between text-[10px] font-mono border-t border-white/5 pt-2 text-slate-500">
                <span>TCS | STATE BANK OF INDIA COMMAND CENTER</span>
                <span>METALLIC SHINE: 100%</span>
              </div>
            </div>

            {/* DETAILS (Right 5-Columns) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {ACHIEVEMENTS.map((award, idx) => (
                <div 
                  key={award.id}
                  className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-3 relative overflow-hidden group hover:border-neon-pink/30 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-neon-pink to-transparent" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs bg-neon-pink/15 text-neon-pink px-2.5 py-0.5 rounded-full">
                      {award.award}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">{award.year}</span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-white text-lg">{award.title}</h3>
                    <span className="font-mono text-xs text-neon-cyan">{award.organization}</span>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed">
                    {award.description}
                  </p>

                  <div className="mt-2 pt-3 border-t border-white/5 font-mono text-[10px] text-slate-300 flex items-center justify-between">
                    <span>IMPACT SCORE:</span>
                    <span className="text-neon-cyan font-bold uppercase">{award.impact}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* --------------------------------------------------------
          SECTION 7 — ABOUT ME
          -------------------------------------------------------- */}
      <section id="about" className="relative py-24 md:py-32 w-full border-t border-white/5 overflow-hidden">
        <BackgroundCode />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-neon-blue uppercase tracking-widest mb-2 flex items-center gap-2">
                <User className="w-4 h-4" /> 06 / Operational Identity
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase text-white">
                Holographic <span className="bg-gradient-to-r from-neon-blue to-neon-cyan bg-clip-text text-transparent">Profile</span>
              </h2>
            </div>
            <p className="text-slate-400 font-mono text-xs md:text-sm max-w-md">
              A comprehensive system analysis of core engineer qualifications, values, and architectural capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* PHOTO PLACEHOLDER / ABSTRACT HOLO MATRIX */}
            <div className="lg:col-span-5 aspect-square max-w-[380px] mx-auto lg:max-w-none w-full glass-panel border border-neon-blue/20 rounded-2xl relative overflow-hidden flex items-center justify-center shadow-2xl scanner-effect">
              {/* Complex concentric sci-fi circular tracks */}
              <div className="absolute inset-4 rounded-full border border-neon-blue/10 animate-spin" style={{ animationDuration: '40s' }} />
              <div className="absolute inset-10 rounded-full border border-dashed border-neon-purple/25 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              <div className="absolute inset-16 rounded-full border border-neon-cyan/15 animate-pulse" />

              {/* Central avatar matrix representing she is an engineering core */}
              <div className="z-10 flex flex-col items-center gap-4 bg-slate-950/80 px-8 py-10 rounded-2xl border border-white/10 text-center max-w-[280px] box-glow-blue">
                <Terminal className="w-12 h-12 text-neon-cyan animate-pulse" />
                <div className="font-mono text-xs text-slate-400">
                  <span className="text-neon-cyan font-bold">AKSHITA SARDA</span>
                  <p className="mt-1 font-sans">SYS_ENG_07</p>
                </div>
                <div className="h-0.5 w-16 bg-gradient-to-r from-neon-blue to-neon-purple" />
                <span className="text-[10px] font-mono text-neon-purple uppercase">TCS SBI Production</span>
              </div>
            </div>

            {/* EXPANDED PROFILE COPY */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-2xl font-bold text-white">
                  Engineering banking resilience with modern frameworks.
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  I am a System Engineer passionate about resolving deep production problems, optimizing SQL query patterns, and ensuring absolute stability of banking applications. In my current assignment under the TCS Core Support group for SBI, I oversee the structural health of critical high-volume transaction databases and automate workflows that maintain compliance and system availability.
                </p>
              </div>

              {/* CORE QUALITIES */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex gap-3.5 items-start">
                  <CheckCircle2 className="w-5 h-5 text-neon-cyan shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">Critical Problem Solver</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">Isolating memory bottlenecks, table locking conditions, and application failures.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex gap-3.5 items-start">
                  <CheckCircle2 className="w-5 h-5 text-neon-purple shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">SLA & Incident Agility</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">Quickly restoring transactional nodes on SBI production bridges during major incidents.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex gap-3.5 items-start">
                  <CheckCircle2 className="w-5 h-5 text-neon-blue shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">Automation Champion</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">Leveraging shell scripting and job overrides to eliminate tedious overnight support tasks.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex gap-3.5 items-start">
                  <CheckCircle2 className="w-5 h-5 text-neon-pink shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">Business Continuity</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">Executing complex disaster-recovery failovers to backup sites under strict compliance timelines.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --------------------------------------------------------
          SECTION 8 — CONTACT
          -------------------------------------------------------- */}
      <section id="contact" className="relative py-24 md:py-32 w-full border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-neon-purple uppercase tracking-widest mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" /> 07 / Transmission Node
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase text-white">
                Contact <span className="bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">Hub</span>
              </h2>
            </div>
            <p className="text-slate-400 font-mono text-xs md:text-sm max-w-md">
              Initiate a secure terminal packet with Akshita. Use either the command terminal console or standard communication lines.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* SECURE CYBER TERMINAL INTERACTIVE (Left 7-Columns) */}
            <div className="lg:col-span-7 rounded-2xl glass-panel border border-neon-cyan/20 bg-slate-950/90 shadow-2xl p-4 md:p-6 flex flex-col justify-between min-h-[420px]">
              <div>
                {/* Header terminal style */}
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4 font-mono text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="ml-2">secure_ssh_terminal v1.0.4</span>
                  </div>
                  <span className="text-neon-cyan font-bold select-none">• SECURE CONNECTION</span>
                </div>

                {/* Display Logs */}
                <div className="font-mono text-xs flex flex-col gap-2 max-h-[260px] overflow-y-auto mb-4 pr-1">
                  {terminalOutput.map((log, index) => (
                    <div key={index} className="whitespace-pre-wrap leading-relaxed text-slate-300">
                      {log.startsWith('>') ? (
                        <span className="text-neon-cyan">{log}</span>
                      ) : log.startsWith('  [') || log.startsWith('  info') ? (
                        <span className="text-neon-blue">{log}</span>
                      ) : (
                        log
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Form Input Command */}
              <form onSubmit={handleTerminalCommand} className="flex gap-3 border-t border-white/5 pt-3">
                <span className="font-mono text-xs text-neon-cyan flex items-center">akshita_guest@terminal:~$</span>
                <input
                  type="text"
                  value={terminalCommand}
                  onChange={(e) => setTerminalCommand(e.target.value)}
                  placeholder="type 'help' or commands..."
                  className="bg-transparent border-0 outline-none flex-1 text-xs font-mono text-white placeholder-slate-700"
                />
                <button
                  type="submit"
                  className="px-4 py-1 rounded bg-neon-cyan text-slate-900 font-bold font-mono text-xs hover:bg-white transition-all cursor-pointer"
                >
                  RUN
                </button>
              </form>
            </div>

            {/* BACKUP FORM & PHYSICAL HUBS (Right 5-Columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              
              {/* Back-up form */}
              <div className="p-6 rounded-2xl glass-panel border border-white/5 flex flex-col gap-4 shadow-xl">
                <h3 className="font-display font-bold text-white text-base">Transmission Packet</h3>
                
                {contactSuccess ? (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-4 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs flex flex-col gap-1 text-center"
                  >
                    <CheckCircle2 className="w-8 h-8 mx-auto text-neon-cyan mb-1" />
                    <span className="font-bold">Transmission complete.</span>
                    <span className="text-slate-400">Akshita Sarda has received your secure message package.</span>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBackupSubmit} className="flex flex-col gap-3">
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ident Name"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/5 focus:border-neon-purple/40 text-xs font-mono outline-none text-white placeholder-slate-600"
                    />
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="secure@email.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/5 focus:border-neon-purple/40 text-xs font-mono outline-none text-white placeholder-slate-600"
                    />
                    <textarea
                      required
                      rows={4}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Describe inquiry requirements..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/5 focus:border-neon-purple/40 text-xs font-mono outline-none text-white placeholder-slate-600 resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-slate-900 font-bold uppercase tracking-widest text-[10px] shadow-md box-glow-purple cursor-pointer transition-all hover:scale-[1.01]"
                    >
                      Broadcast Message
                    </button>
                  </form>
                )}
              </div>

              {/* FLOATING HOLOGRAPHIC BUTTONS (Physical Hubs) */}
              <div className="grid grid-cols-2 gap-3.5">
                <a
                  href="https://www.linkedin.com/in/akshita-sarda-a8079a243"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-xl glass-panel border border-white/5 hover:border-neon-blue/30 text-center font-mono text-xs text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Linkedin className="w-4 h-4 text-neon-blue" />
                  LinkedIn
                </a>

                <a
                  href="https://github.com/akshita2k2"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-xl glass-panel border border-white/5 hover:border-neon-purple/30 text-center font-mono text-xs text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4 text-neon-purple" />
                  GitHub
                </a>

                <a
                  href="mailto:akshita2k2@gmail.com"
                  className="p-3.5 rounded-xl glass-panel border border-white/5 hover:border-neon-cyan/30 text-center font-mono text-xs text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2 col-span-2"
                >
                  <Mail className="w-4 h-4 text-neon-cyan" />
                  akshita2k2@gmail.com
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CODA */}
      <footer className="w-full py-10 border-t border-white/5 glass-panel text-center text-xs font-mono text-slate-600 px-6">
        <p className="mb-2">Designed and engineered by Akshita Sarda &copy; 2026. All rights reserved.</p>
        <div className="flex justify-center gap-4 text-[10px] text-slate-700">
          <span>SECURE_SHA_HASH: f6b3a2e0c1f</span>
          <span>•</span>
          <span>TCS_SBI_SUPPORT_CMD</span>
          <span>•</span>
          <span>99.99% SYSTEM RESILIENCE</span>
        </div>
      </footer>

      {/* --------------------------------------------------------
          MODAL LAYERS & POPUPS
          -------------------------------------------------------- */}
      
      {/* 1. Skill detailed popup */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Background glass overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSkill(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-filter backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg glass-panel border border-neon-cyan/20 rounded-2xl overflow-hidden p-6 shadow-2xl z-10 flex flex-col gap-4 bg-slate-950"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-neon-cyan" />
                  <span className="font-display font-bold text-white text-lg">{selectedSkill.name} Details</span>
                </div>
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="p-1 rounded-full bg-slate-900 border border-white/10 hover:border-neon-cyan/50 text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-4 font-mono text-xs">
                <div className="flex justify-between items-center text-slate-400 border-b border-white/5 pb-2">
                  <span>CATEGORY</span>
                  <span className="text-neon-cyan uppercase">{selectedSkill.category}</span>
                </div>
                <div className="flex justify-between items-center text-slate-400 border-b border-white/5 pb-2">
                  <span>PROFICIENCY LEVEL</span>
                  <span className="text-white font-bold">{selectedSkill.level}%</span>
                </div>
                <div className="flex justify-between items-center text-slate-400 border-b border-white/5 pb-2">
                  <span>PRIMARY PLATFORM</span>
                  <span className="text-neon-purple uppercase">{selectedSkill.useCase}</span>
                </div>

                <div className="mt-2">
                  <span className="text-neon-cyan font-bold uppercase text-[10px]">Description:</span>
                  <p className="text-slate-300 font-sans text-sm mt-1 leading-relaxed">
                    {selectedSkill.description}
                  </p>
                </div>

                <div className="mt-2">
                  <span className="text-neon-purple font-bold uppercase text-[10px]">SBI Support Incident Records:</span>
                  <p className="text-slate-300 font-sans text-sm mt-1 leading-relaxed italic bg-slate-900/60 p-3 rounded-lg border border-white/5">
                    "{selectedSkill.experience}"
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedSkill(null)}
                className="mt-4 py-2.5 rounded-xl bg-neon-cyan text-slate-900 font-bold uppercase tracking-widest text-[10px] hover:bg-white cursor-pointer transition-all"
              >
                Close Connection
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Project detailed modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Background glass overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/85 backdrop-filter backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl glass-panel border border-neon-cyan/20 rounded-2xl overflow-hidden p-6 shadow-2xl z-10 flex flex-col gap-5 bg-slate-950"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <div>
                  <span className="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">{selectedProject.category}</span>
                  <h3 className="font-display font-bold text-white text-xl md:text-2xl mt-0.5">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded-full bg-slate-900 border border-white/10 hover:border-neon-cyan/50 text-slate-400 hover:text-white transition-all cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-4 text-xs md:text-sm">
                
                {/* Meta details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[11px] bg-slate-900/65 p-3 rounded-xl border border-white/5">
                  <div>
                    <span className="text-slate-500 block">ROLE</span>
                    <span className="text-white font-semibold">{selectedProject.role}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">METRIC</span>
                    <span className="text-neon-cyan font-bold">{selectedProject.metrics}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500 block">CORE SYSTEM TECH</span>
                    <span className="text-neon-purple font-semibold">{selectedProject.technologies.join(', ')}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3.5 max-h-[250px] overflow-y-auto pr-2">
                  <div>
                    <h4 className="font-display font-semibold text-white text-sm mb-1">Project Concept</h4>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed">{selectedProject.description}</p>
                  </div>

                  <div>
                    <h4 className="font-display font-semibold text-white text-sm mb-1">Business Impact</h4>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed">{selectedProject.impact}</p>
                  </div>

                  <div>
                    <h4 className="font-display font-semibold text-white text-sm mb-1.5">Primary Accomplishments</h4>
                    <ul className="flex flex-col gap-2">
                      {selectedProject.details.map((detail, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-400">
                          <Check className="w-4 h-4 text-neon-cyan shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="py-2.5 rounded-xl bg-neon-cyan text-slate-900 font-bold uppercase tracking-widest text-[10px] hover:bg-white cursor-pointer transition-all"
              >
                Safe Disconnect
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Resume compiler terminal overlay */}
      <AnimatePresence>
        {compilingResume && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-slate-950/90 backdrop-filter backdrop-blur-md" />

            <div className="relative w-full max-w-xl glass-panel border border-neon-blue/30 rounded-2xl overflow-hidden p-6 shadow-2xl z-10 flex flex-col gap-4 bg-slate-950">
              <div className="flex justify-between items-center border-b border-white/10 pb-3 font-mono text-xs text-slate-500">
                <span>COMPILING_SARDA_RESUME.C</span>
                <span className="text-neon-blue font-bold animate-pulse">EXECUTING COMPILER</span>
              </div>

              <div className="font-mono text-xs text-slate-400 bg-slate-900/80 p-4 rounded-xl border border-white/5 flex flex-col gap-2 min-h-[220px]">
                {resumeTerminalLogs.map((log, index) => (
                  <motion.div 
                    key={index}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className={`${log.startsWith('[SUCCESS]') ? 'text-neon-cyan font-bold' : log.startsWith('[INFO]') ? 'text-neon-blue' : 'text-slate-300'}`}
                  >
                    {log}
                  </motion.div>
                ))}
                {/* Blinking cursor */}
                <div className="flex gap-1">
                  <span className="text-neon-blue animate-pulse">akshita@support:~$</span>
                  <span className="w-2 h-4 bg-white animate-pulse" />
                </div>
              </div>

              <div className="text-center font-mono text-[10px] text-slate-600 animate-pulse">
                System records verified dynamically • Document compiled successfully
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
