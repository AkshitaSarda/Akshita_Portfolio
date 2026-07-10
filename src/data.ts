import { Milestone, SkillDetails, ProjectDetails, AchievementDetails } from './types';

export const MILESTONES: Milestone[] = [
  {
    id: 'm1',
    year: '2021',
    title: 'Began Academic Journey',
    institution: 'Started B.Sc in Information Technology',
    description: 'Laid the solid theoretical foundations of computer science, data structures, database management systems, and algorithms.',
    skills: ['Information Technology', 'Computer Science Foundations', 'Systems Analysis'],
    type: 'education',
  },
  {
    id: 'm2',
    year: '2022',
    title: 'Learned Core Engineering',
    institution: 'Programming & System Basics',
    description: 'Mastered high-demand technical languages and core web technologies, writing robust scripts and understanding execution engines.',
    skills: ['Java', 'SQL', 'HTML', 'CSS'],
    type: 'tech',
  },
  {
    id: 'm3',
    year: '2024',
    title: 'Launched Professional Career',
    institution: 'Joined Tata Consultancy Services (TCS)',
    description: 'Inducted into India\'s leading global IT service company. Trained on large-scale infrastructure and enterprise operations.',
    skills: ['Enterprise Systems', 'ITIL Framework', 'Production Operations'],
    type: 'professional',
  },
  {
    id: 'm4',
    year: '2024 - Present',
    title: 'SBI Core Banking Support',
    institution: 'State Bank of India (SBI) Core Banking Support Unit',
    description: 'Assigned to the high-stakes production support division of SBI, managing mission-critical transactional banking clusters processing millions of queries daily.',
    skills: ['Core Banking', 'Linux', 'Unix Shell Scripting', 'SQL Querying'],
    type: 'professional',
  },
  {
    id: 'm5',
    year: 'Active Role',
    title: 'Application Support Engineer',
    institution: 'Production Operations Command Center',
    description: 'Ensuring 99.99% system availability, solving high-priority technical incidents, optimizing batch procedures, and driving root-cause-analysis investigations.',
    skills: ['Incident Management', 'Autosys Batch Scheduling', 'EOD/SOD Orchestration', 'DR Drills'],
    type: 'professional',
  }
];

export const SKILLS: SkillDetails[] = [
  {
    name: 'SQL',
    category: 'database',
    level: 95,
    description: 'Expert-level querying, optimization, transaction validation, and analytical report creation in enterprise Oracle/DB2/Sybase instances.',
    experience: 'Analyzed thousands of ledger errors, validated massive end-of-day transaction outputs, and wrote custom diagnostic queries for live issue tracking.',
    useCase: 'SBI Production Support'
  },
  {
    name: 'Linux',
    category: 'os-shell',
    level: 90,
    description: 'Proficient in RedHat Enterprise Linux command-line operations, server performance analysis, and log aggregation.',
    experience: 'Monitored cluster resources, parsed dense stack traces, cleared socket bottlenecks, and maintained environment configurations.',
    useCase: 'Server Support & Management'
  },
  {
    name: 'Unix',
    category: 'os-shell',
    level: 88,
    description: 'Robust server navigation, process control, system security, and permission configurations across multi-tier legacy systems.',
    experience: 'Designed, audited, and maintained custom utility execution layers running core banking processes.',
    useCase: 'Legacy Core Support'
  },
  {
    name: 'Shell Scripting',
    category: 'os-shell',
    level: 90,
    description: 'Creating Bash/Korn Shell automations for system log sweeping, automated health checks, alert setups, and reports.',
    experience: 'Created batch health diagnostic utilities that reduced manual system verification time by 80% during production handovers.',
    useCase: 'Production Automation'
  },
  {
    name: 'Autosys',
    category: 'operations',
    level: 92,
    description: 'Mastery over CA Workload Automation (Autosys) job definitions, dependencies, calendars, and manual overrides.',
    experience: 'Orchestrated complex sequence configurations for thousands of batch flows processing overnight transactions.',
    useCase: 'Batch Stream Scheduling'
  },
  {
    name: 'Java',
    category: 'programming',
    level: 80,
    description: 'Deep understanding of JVM internals, object-oriented paradigms, concurrency basics, exception handling, and runtime behaviors.',
    experience: 'Navigated SBI application source code to isolate exception vectors and trace error origins during production failures.',
    useCase: 'Application Troubleshooting'
  },
  {
    name: 'HTML',
    category: 'web',
    level: 85,
    description: 'Structural web pages, semantics, responsive containers, and web layouts.',
    experience: 'Created support team dashboards and operational wikis to simplify document navigation for 50+ engineers.',
    useCase: 'Knowledge Management System'
  },
  {
    name: 'CSS',
    category: 'web',
    level: 80,
    description: 'Modern flexbox/grid layouts, aesthetic theme setups, transitions, and component styles.',
    experience: 'Styled modern portal environments and monitoring displays to visually map active incident levels.',
    useCase: 'Team Dashboard Styling'
  },
  {
    name: 'Incident Management',
    category: 'operations',
    level: 95,
    description: 'Certified or deeply practiced in ITIL methodologies, handling Priority 1/2 major incidents with swift coordination.',
    experience: 'Led and collaborated on critical production calls to restore SBI services, maintaining strict SLAs and client communication.',
    useCase: 'SLA Maintenance & SLA Restoration'
  },
  {
    name: 'Banking Operations',
    category: 'operations',
    level: 92,
    description: 'Broad knowledge of financial clearing, interest posting processes, debit/credit ledger states, and secure message passing.',
    experience: 'Supervised the execution and recovery of End-of-Day (EOD) interest calculation batches handling billions of deposits.',
    useCase: 'Financial Transaction Health'
  }
];

export const EXPERIENCE_CARD_DATA = [
  {
    title: 'Production Support',
    description: 'Providing round-the-clock structural support for the State Bank of India core banking applications, ensuring absolute uptime.',
    metrics: '99.99% Core System Availability'
  },
  {
    title: 'Incident Management',
    description: 'Acutely managing system alerts, resolving application downtime, coordinating recovery bridges, and reporting incident scopes.',
    metrics: 'ITIL Best Practices'
  },
  {
    title: 'SQL Querying',
    description: 'Designing highly complex queries to extract data, audit financial logs, and trace transaction discrepancies across multi-terabyte data warehouses.',
    metrics: 'Diagnostic Database Audits'
  },
  {
    title: 'Linux & Unix Systems',
    description: 'Operating in high-security multi-cluster terminal systems, analyzing memory thresholds, and resolving operating system bottlenecks.',
    metrics: 'Performance Monitoring'
  },
  {
    title: 'Shell Scripting',
    description: 'Automating standard operating checklists, server health verification, process checks, and log sweeps to decrease operational latency.',
    metrics: '80% Automation Efficiency'
  },
  {
    title: 'Autosys Batch Orchestration',
    description: 'Overseeing, configuring, and triggering enterprise scheduled workloads, auditing job dependencies, and managing failed runs.',
    metrics: 'Workload Automation Master'
  },
  {
    title: 'EOD / SOD Monitoring',
    description: 'Managing the highly critical End-of-Day (EOD) and Start-of-Day (SOD) batch processes that compute interests, close ledger dates, and boot channels.',
    metrics: 'Critical Overnight Batches'
  },
  {
    title: 'Root Cause Analysis (RCA)',
    description: 'Investigating complex application errors, analyzing logs, isolating memory leaks or locking scenarios, and documenting preventive structures.',
    metrics: 'Permanent Issue Elimination'
  },
  {
    title: 'Deployment & DR Drills',
    description: 'Participating in massive disaster-recovery simulations, replicating mainframes to backup nodes, and verifying release builds in production environments.',
    metrics: 'Business Continuity Excellence'
  }
];

export const PROJECTS: ProjectDetails[] = [
  {
    id: 'p1',
    title: 'Core Banking Production Support',
    category: 'TCS - SBI Operations',
    description: 'Directly managed production operations of the national scale SBI core banking transaction platforms, ensuring seamless performance and near-zero service lag.',
    role: 'Primary Production Support Specialist',
    impact: 'Protected daily transactional pathways for millions of active account holders, minimizing network drop rates and locking bottlenecks.',
    technologies: ['Linux/Unix', 'Oracle DB', 'Autosys', 'Shell Scripting', 'Enterprise Log Analyzers'],
    metrics: '99.99% Uptime SLA',
    details: [
      'Monitored live transactional volumes, identifying queue buildups and isolating unresponsive service channels.',
      'Investigated core database table locking situations, applying safe release procedures to unblock delayed payment messages.',
      'Collaborated on cross-functional emergency bridges with networks, middleware, and core developer teams during unexpected outages.',
      'Documented complete SOPs for transaction verification and alert thresholds.'
    ]
  },
  {
    id: 'p2',
    title: 'End-of-Day (EOD) Automation & Sweep',
    category: 'System Automation Project',
    description: 'Designed and deployed advanced Linux Shell script routines to sweep logs and verify state completeness before and during the critical overnight banking cycles.',
    role: 'Lead Automation Engineer',
    impact: 'Reduced manual checklist runtime by 2.5 hours nightly, drastically decreasing the window of human oversight and error.',
    technologies: ['Bash/Ksh', 'Autosys', 'Linux Utilities', 'SQL Scripting'],
    metrics: '2.5 Hours Restored Daily',
    details: [
      'Analyzed recurring bottleneck steps in the nightly End-of-Day interest postings.',
      'Wrote automated terminal scanners that analyze database schemas, confirm batch task entries, and flag missing tables.',
      'Constructed a notification engine that forwards immediate diagnostic states directly to support teams upon batch failure.',
      'Safeguarded sequential task execution using robust semaphore flags in Shell scripts.'
    ]
  },
  {
    id: 'p3',
    title: 'Database Discrepancy & Audit Tool',
    category: 'Analytical Tool Development',
    description: 'Built automated SQL-driven validation scripts that reconcile inter-branch ledger files against primary relational transaction databases, detecting balance offsets.',
    role: 'Database Operations Specialist',
    impact: 'Dramatically accelerated discrepancy identification from days to seconds, maintaining immaculate audits for regulatory requirements.',
    technologies: ['Advanced SQL', 'Stored Procedures', 'DB2/Oracle', 'Excel VBA'],
    metrics: '99.9% Audit Accuracy',
    details: [
      'Developed a series of deeply nested aggregate SQL queries that detect minute differences between electronic clearing logs and core ledgers.',
      'Optimized indexing and join paths on multi-million row archive tables to complete auditing sweeps under 5 minutes.',
      'Engineered an interactive CSV output formatting script to automatically build reconciliation matrices for branch managers.',
      'Prevented interest-posting errors by isolating missing ledger postings during holiday transitions.'
    ]
  }
];

export const ACHIEVEMENTS: AchievementDetails[] = [
  {
    id: 'a1',
    title: 'TCS Star Team Award',
    award: 'Star of the Quarter',
    organization: 'Tata Consultancy Services',
    year: '2025',
    description: 'Granted for exceptional agility, technical acumen, and selfless dedication during the major upgrade of SBI Core Banking infrastructure.',
    impact: 'Maintained 100% operation uptime during the entire transition window and received outstanding client testimonials.'
  },
  {
    id: 'a2',
    title: 'Best Team Award',
    award: 'Operational Excellence',
    organization: 'SBI support Command Center',
    year: '2025',
    description: 'Awarded to the outstanding support team for resolving critical core banking system incidents under severe SLA timeframes.',
    impact: 'Recognized for excellent SLA compliance, fast incident response times, and exceptional root cause analysis results.'
  }
];
