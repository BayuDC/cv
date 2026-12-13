import type { CvDocument } from '~/types/cv';

/**
 * Single source of truth for Bayu Dwi Cahyono's Personal Digital CV.
 * Enforces privacy guardrails (no NIM, class code, home street address,
 * phone number, or sensitive personal identifiers).
 */
export const cvData: CvDocument = {
  nav: [
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
  ],
  tickerItems: [
    'Semarang, Indonesia',
    'Network Engineering',
    'Cybersecurity Ops',
    'Linux & Docker',
    'Web Development',
    'PC Enthusiast',
    'Hackintosh User',
    'Team Pixel',
  ],
  profile: {
    fullName: 'Bayu Dwi Cahyono',
    brandName: 'BayuDC',
    headline: 'Network & Cybersecurity Engineer',
    location: 'Semarang, Central Java, Indonesia',
    photoUrl: '/images/profile.webp',
    tagline:
      'Telecommunication Engineering undergraduate focused on network infrastructure, Linux administration, and cybersecurity operations.',
    facts: [
      { label: 'Years Old', value: '23' },
      { label: 'Years of Work Experience', value: '2+' },
      { label: 'Telecommunication Engineering', value: 'D4' },
      { label: 'Semarang, Indonesia', value: 'UTC+7' },
    ],
  },
  about: {
    leadParagraph:
      'I am a Telecommunication Engineering undergraduate at Politeknik Negeri Semarang with hands-on experience in cybersecurity operations, Linux server administration, and enterprise networking.',
    leadHighlights: ['cybersecurity operations', 'Linux server administration', 'enterprise networking'],
    secondaryParagraph:
      'My background spans from building and troubleshooting campus and school networks to conducting vulnerability assessments during my internship in Cybersecurity Operations and Detection. Outside of work and classes, I am a PC enthusiast and gamer who enjoys tinkering with macOS setups and custom Android ROMs.',
    directionNote:
      'Focused on growing as a Network & Cybersecurity Engineer who bridges reliable telecommunications infrastructure with proactive security defense.',
  },
  education: [
    {
      id: 'polines',
      institution: 'Politeknik Negeri Semarang',
      credential: 'Bachelor of Applied Science (D4) in Telecommunication Engineering',
      period: '2023 – Present (Expected 2027)',
      focus:
        'Telecommunications networks, wireless security, routing & switching, and network management.',
      current: true,
    },
    {
      id: 'smk-tunas-harapan',
      institution: 'SMK Tunas Harapan Pati',
      credential: 'Computer and Network Engineering (Teknik Komputer dan Jaringan)',
      period: '2019 – 2022',
      focus:
        'Foundational networking, system administration, hardware troubleshooting, and web technologies.',
      current: false,
    },
  ],
  skills: [
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      kind: 'Technical',
      icon: 'ph:shield-check',
      items: ['Vulnerability Assessment', 'Web Pentesting', 'Nessus', 'Burp Suite'],
    },
    {
      id: 'networking',
      title: 'Networking & Telecom',
      kind: 'Technical',
      icon: 'ph:network',
      items: ['Routing', 'Switching', 'Cellular & RF Systems', 'Network Management and Monitoring'],
    },
    {
      id: 'systems',
      title: 'Systems & Infrastructure',
      kind: 'Technical',
      icon: 'ph:terminal-window',
      items: ['Linux Server Administration', 'Docker', 'Tailscale'],
    },
    {
      id: 'programming',
      title: 'Programming & Web',
      kind: 'Technical',
      icon: 'ph:code',
      items: ['Laravel', 'Vue.js', 'Nuxt', 'Express', 'Tailwind', 'Typescript'],
    },
    {
      id: 'commerce',
      title: 'Digital Commerce',
      kind: 'Technical',
      icon: 'ph:briefcase',
      items: ['Game Account Trading', 'Customer Support', 'Negotiation'],
    },
    {
      id: 'soft',
      title: 'Non-Technical (Soft) Skills',
      kind: 'Non-Technical',
      icon: 'ph:users-three',
      items: [
        'Technical Teaching',
        'Troubleshooting',
        'Team Collaboration',
        'Perfectionist',
      ],
    },
  ],
  experience: [
    {
      id: 'datacomm',
      role: 'Cybersecurity Operations & Detection Intern',
      organization: 'PT Datacomm Diangraha',
      period: 'Feb 2026 – Aug 2026',
      tag: 'Cybersecurity Ops',
      summary:
        'Conducted monthly vulnerability assessments using CVSS v4.0 for 4 external companies and supported enterprise phishing campaigns and threat detection workflows.',
      highlights: [
        'Executed monthly vulnerability assessments across 4 external enterprise clients using Nessus and Burp Suite.',
        'Evaluated vulnerability severity using the CVSS v4.0 standard and delivered actionable remediation reports.',
        'Assisted in executing enterprise phishing simulation campaigns to measure security awareness and strengthen threat detection workflows.',
      ],
    },
    {
      id: 'shirayuki-hime',
      role: 'Digital Storefront Owner (Side Hustle)',
      organization: 'Shirayuki Hime Store at Itemku.com',
      period: 'Apr 2024 – Present',
      tag: 'Digital Commerce',
      summary:
        'Operating an independent online storefront focused exclusively on Genshin Impact accounts, achieving 500+ accounts sold with a 5-star rating across 300+ buyer reviews.',
      highlights: [
        'Sold 500+ Genshin Impact accounts on the shirayuki-hime Itemku storefront while maintaining a 5-star rating from 300+ customer reviews.',
        'Verified account credentials, security bindings, and inventory records to ensure smooth and safe handovers.',
        'Handled end-to-end pricing, buyer inquiries, after-sales support, and cash flow ledger tracking.',
      ],
    },
    {
      id: 'smk-teacher',
      role: 'Teacher & IT Support',
      organization: 'SMK Tunas Harapan Pati',
      period: 'Jul 2022 – Jun 2023',
      tag: 'Teaching & Infra',
      summary:
        'Taught Desktop Programming for TKJ students, maintained school LAN infrastructure, migrated servers from Windows to Fedora Linux with Docker, and contributed to Android exam app backend and security.',
      highlights: [
        'Taught Desktop Programming to Computer and Network Engineering (TKJ) students while serving on the school IT team to maintain local network infrastructure.',
        'Migrated school servers from Windows to Fedora Linux and redeployed operational applications using Docker containers.',
        'Contributed to backend development and security features for an Android-based school examination application.',
      ],
    },
    {
      id: 'rsu-fastabiq',
      role: 'IT Support Intern (PKL)',
      organization: 'RSU Fastabiq Sehat PKU Muhammadiyah',
      period: 'Jul 2021 – Sep 2021',
      tag: 'IT Support',
      summary:
        'Configured and optimized hospital local network devices including MikroTik routers and Access Points, alongside routine PC assembly, maintenance, and hardware troubleshooting.',
      highlights: [
        'Configured and optimized local network devices, including MikroTik routers and Access Point management.',
        'Performed PC hardware assembly, routine maintenance, and technical troubleshooting to keep hospital workstations running reliably.',
      ],
    },
  ],
  projects: [
    {
      id: 'self-hosted-homelab',
      title: 'Self-Hosted Homelab',
      year: '2026',
      description:
        'Personal self-hosted homelab running containerized daily services—including 9router for AI routing, Immich for photo backups, Navidrome for music streaming, Jellyfin for anime, and Cloudreve for private cloud storage. Built to keep full ownership of my personal data and media while practicing Linux server administration and container operations.',
      techStack: ['Docker', 'Linux', 'Tailscale'],
      repoUrl: null,
      demoUrl: null,
      previewImage: '/images/projects/homelab.webp',
    },
    {
      id: 'msi-modern-15-hackintosh',
      title: 'MSI Modern 15 Hackintosh',
      year: '2026',
      description:
        'Fully working macOS 26 Tahoe Hackintosh running on an MSI Modern 15 (AMD Ryzen 5 5500U, 16 GB DDR4) with a custom OpenCore EFI configuration. Hardware-modded with an Intel Wi-Fi card to achieve reliable wireless connectivity and daily-driver stability on non-Apple hardware.',
      techStack: ['OpenCore', 'macOS', 'EFI Modding'],
      repoUrl: null,
      demoUrl: null,
      previewImage: '/images/projects/hackintosh.webp',
    },
    {
      id: 'nessus-va-pipeline',
      title: 'Automated Nessus VA Reporting',
      year: '2026',
      description:
        'Automated vulnerability assessment reporting pipeline combining a Nessus DOM extractor with an n8n AI Agent and RAG workflow to produce Word-ready findings in a single copy. Built during my internship after getting tired of manually copy-pasting each vulnerability component one by one from Nessus into Word reports.',
      techStack: ['n8n', 'Nessus', 'AI Agent'],
      repoUrl: null,
      demoUrl: null,
      previewImage: '/images/projects/nessus-va-pipeline.svg',
    },
    {
      id: 'undip-vokasi-network',
      title: 'UNDIP Vocational School Network Design',
      year: '2025',
      description:
        'Four-story building network architecture designed for Diponegoro University\'s Vocational School, implementing dynamic OSPF routing and dual-ISP internet failover alongside core LAN configuration. Built as the capstone project for my Advanced Computer Networks course to ensure resilient, uninterrupted multi-floor connectivity.',
      techStack: ['OSPF', 'ISP Failover', 'Routing & Switching'],
      repoUrl: null,
      demoUrl: null,
      previewImage: '/images/projects/undip-vokasi-network.webp',
    },
    {
      id: 'volto',
      title: 'Volto',
      year: '2025',
      description:
        'IoT electrical monitoring and protection system with remote web-based control, real-time power tracking, and automatic cut-off against overcurrent or unstable voltage. Built for a campus IoT assignment on a custom PCB designed in KiCad, integrating an ESP32, PZEM-004T sensors, and relay modules with an MQTT-backed dashboard.',
      techStack: ['ESP32', 'KiCad', 'MQTT', 'Nuxt'],
      repoUrl: null,
      demoUrl: null,
      previewImage: '/images/projects/volto.webp',
    },
    {
      id: 'kiroku',
      title: 'Kiroku',
      year: '2025',
      description:
        'Inventory and equipment lending web app for tracking tools, consumables, borrowing workflows, and user access control. Started as an unexpected trade-off for missed classes—instead of the usual campus cleaning duty, my lecturer challenged me to build a practical web app instead.',
      techStack: ['Nuxt', 'Laravel', 'Tailwind'],
      repoUrl: 'https://github.com/BayuDC/kiroku',
      demoUrl: null,
      previewImage: '/images/projects/kiroku.webp',
    },
    {
      id: 'barokah-shop',
      title: 'Barokah Shop',
      year: '2024',
      description:
        'Online grocery storefront paired with a role-based admin dashboard for managing products, inventory stocks, employees, and transactions. Built as a learning project after discovering that Laravel could deliver reactive, real-time interfaces like a JavaScript framework using Livewire.',
      techStack: ['Nuxt', 'Laravel', 'Livewire'],
      repoUrl: 'https://github.com/BayuDC/barokah-shop',
      demoUrl: null,
      previewImage: '/images/projects/barokah-shop.webp',
    },
    {
      id: 'waifuseum',
      title: 'Waifuseum',
      year: '2023',
      description:
        'Anime image gallery backed by a custom REST API that automates media hosting via Discord and indexes image metadata in MongoDB. Started as my first hands-on project to learn Nuxt by leveraging Discord\'s CDN as near-unlimited storage via a bot, before being archived once Discord patched CDN link expiration.',
      techStack: ['Nuxt', 'TypeScript', 'Express', 'MongoDB'],
      repoUrl: 'https://github.com/BayuDC/waifuseum',
      demoUrl: null,
      previewImage: '/images/projects/waifuseum.webp',
    },
    {
      id: 'warnetku',
      title: 'Warnetku',
      year: '2022',
      description:
        'Internet cafe management system for managing workstations, operator roles, rental pricing tiers, and customer billing transactions. Built as my first hands-on practice project right after picking up Laravel from YouTube tutorials.',
      techStack: ['Laravel', 'PostgreSQL', 'Bootstrap'],
      repoUrl: 'https://github.com/BayuDC/warnetku',
      demoUrl: null,
      previewImage: '/images/projects/warnetku.webp',
    },
  ],
  certificates: [
    {
      id: 'cisco-ccna',
      title: 'Cisco CCNA & Systems Certifications',
      issuer: 'Cisco Networking Academy',
      period: 'Nov 2024 – Jul 2025',
      summary:
        'Four completed Cisco Networking Academy courses offered through Semarang State Polytechnic covering core networking, routing & switching, wireless essentials, and Linux/OS fundamentals.',
      modules: [
        {
          id: 'operating-systems-basics',
          title: 'Operating Systems Basics',
          completedAt: '18 Nov 2024',
          previewImage: '/certificates/operating-systems-basics.webp',
        },
        {
          id: 'ccna-introduction-to-networks',
          title: 'CCNA: Introduction to Networks',
          completedAt: '03 Feb 2025',
          previewImage: '/certificates/ccna-introduction-to-networks.webp',
        },
        {
          id: 'linux-unhatched',
          title: 'Linux Unhatched',
          completedAt: '24 Apr 2025',
          previewImage: '/certificates/linux-unhatched.webp',
        },
        {
          id: 'ccna-switching-routing-wireless-essentials',
          title: 'CCNA: Switching, Routing, and Wireless Essentials',
          completedAt: '07 Jul 2025',
          previewImage: '/certificates/ccna-switching-routing-wireless-essentials.webp',
        },
      ],
    },
  ],
  contact: {
    availabilityNote:
      'Open to network engineering, Linux infrastructure, and cybersecurity internship or junior engineering opportunities.',
    links: [
      {
        id: 'email',
        label: 'Email',
        value: 'bayudc@icloud.com',
        href: 'mailto:bayudc@icloud.com',
        icon: 'ph:envelope-simple',
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/BayuDC',
        href: 'https://github.com/BayuDC',
        icon: 'ph:github-logo',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/bayudc',
        href: 'https://www.linkedin.com/in/bayudc',
        icon: 'ph:linkedin-logo',
      },
    ],
  },
};
