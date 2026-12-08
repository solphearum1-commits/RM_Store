"use client";

import React, { useState, useEffect } from "react";
import {
  Sun,
  Moon,
  Globe,
  Menu,
  X,
  ArrowUpRight,
  ExternalLink,
  Github,
  Linkedin,
  Send,
  Mail,
  MapPin,
  Copy,
  Check,
  FileText,
  ChevronUp,
  Code2,
  Server,
  Palette,
  Sparkles,
  Briefcase,
  Quote,
  Layers,
  CheckCircle2,
  ArrowRight,
  Terminal,
  Download,
} from "lucide-react";

const CONTENT = {
  en: {
    brand: {
      name: "Sovann.dev",
      fullName: "Sovann Rith",
      role: "Senior Full-Stack Engineer & UI/UX Designer",
      location: "Phnom Penh / Siem Reap, Cambodia",
      email: "hello@sovannrith.dev",
    },
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
      hireMe: "Hire Me",
    },
    hero: {
      status: "Available for new opportunities",
      greeting: "Hi, I'm Sovann Rith",
      headlineStart: "Crafting digital products that feel ",
      headlineAccent: "effortless & refined.",
      subtitle:
        "Senior Software Engineer & Product Designer specializing in scalable React architectures, high-craft interfaces, and modern cloud applications that drive measurable business impact.",
      ctaWork: "View My Work",
      ctaContact: "Contact Me",
      ctaResume: "Resume / CV",
      stats: [
        { value: "6+", label: "Years Experience" },
        { value: "40+", label: "Projects Delivered" },
        { value: "25+", label: "Happy Clients" },
      ],
    },
    projects: {
      badge: "Selected Work",
      title: "Featured Projects",
      subtitle:
        "A curated collection of web applications, design systems, and mobile experiences engineered with precision.",
      categories: [
        { id: "all", label: "All" },
        { id: "webapp", label: "Web App" },
        { id: "uiux", label: "UI/UX" },
        { id: "mobile", label: "Mobile" },
      ],
      detailsBtn: "Case Study",
      liveBtn: "Live Demo",
      modal: {
        overview: "Project Overview",
        challenge: "The Challenge",
        solution: "The Solution",
        techStack: "Technologies Used",
        close: "Close Preview",
      },
      items: [
        {
          id: "angkor-pay",
          category: "webapp",
          categoryLabel: "Web App",
          title: "AngkorPay Merchant Analytics",
          shortDesc:
            "Real-time financial dashboard and KHQR settlement platform serving 12,000+ local SMEs across Cambodia.",
          tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind"],
          year: "2025",
          theme: "indigo",
          mockupType: "dashboard",
          overview:
            "AngkorPay is a comprehensive fintech dashboard engineered to help merchants track real-time KHQR transactions, manage multi-branch settlements, and automate monthly tax reporting.",
          challenge:
            "Merchants struggled with fragmented payment notifications and slow end-of-day reconciliation across multiple point-of-sale terminals, causing delays in cash flow visibility.",
          solution:
            "Architected a WebSocket-powered React dashboard with optimistic UI updates, sub-second transaction filtering, and automated PDF/CSV settlement exports, reducing reconciliation time by 78%.",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "lumina-ds",
          category: "uiux",
          categoryLabel: "UI/UX",
          title: "Lumina Enterprise Design System",
          shortDesc:
            "A multi-brand component library and token architecture unifying 8 SaaS products with WCAG AAA accessibility.",
          tags: ["Figma", "React", "Storybook", "Radix UI", "CSS Tokens"],
          year: "2025",
          theme: "cyan",
          mockupType: "design-system",
          overview:
            "Lumina is a scalable design system built from the ground up to bridge the gap between product designers and frontend engineers across an enterprise software suite.",
          challenge:
            "Inconsistent UI patterns, duplicated CSS, and accessibility gaps across 8 different web apps slowed down feature velocity and fragmented the brand experience.",
          solution:
            "Designed a semantic token hierarchy in Figma synced directly to a headless React component library with 65+ accessible primitives, cutting UI development time by 50%.",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "kroma-travel",
          category: "mobile",
          categoryLabel: "Mobile",
          title: "Kroma — Smart Travel Companion",
          shortDesc:
            "AI-assisted itinerary planner and offline temple guide for travelers exploring Siem Reap and Southeast Asia.",
          tags: ["React Native", "Expo", "GraphQL", "Mapbox", "Zustand"],
          year: "2024",
          theme: "emerald",
          mockupType: "mobile",
          overview:
            "Kroma helps travelers discover curated heritage routes, book verified local guides, and navigate archaeological parks with full offline map support.",
          challenge:
            "Tourists frequently lose cellular connectivity around remote heritage sites, making standard cloud-dependent travel apps unreliable when needed most.",
          solution:
            "Built an offline-first mobile experience with local SQLite caching, vector tile maps, and a clean gesture-driven UI that achieved a 4.9-star rating across 18,000+ downloads.",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "nebula-ai",
          category: "webapp",
          categoryLabel: "Web App",
          title: "Nebula AI Document Workspace",
          shortDesc:
            "Collaborative knowledge base with semantic search, instant Khmer/English summarization, and live multiplayer editing.",
          tags: ["Next.js", "Tailwind CSS", "OpenAI API", "WebSockets", "Prisma"],
          year: "2024",
          theme: "violet",
          mockupType: "workspace",
          overview:
            "Nebula combines a distraction-free block editor with intelligent document analysis, enabling distributed teams to draft, translate, and query internal wikis effortlessly.",
          challenge:
            "Teams dealing with bilingual Khmer and English documentation spent hours manually translating policy documents and searching across scattered folders.",
          solution:
            "Implemented a sleek command-palette interface (Cmd+K) paired with vector embeddings for instant bilingual Q&A and real-time collaborative cursors.",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "mekong-estate",
          category: "uiux",
          categoryLabel: "UI/UX",
          title: "Mekong Luxury Real Estate",
          shortDesc:
            "Editorial property discovery experience with interactive 3D floor plans, mortgage calculators, and virtual tours.",
          tags: ["UI/UX Design", "React", "Framer Motion", "Three.js"],
          year: "2024",
          theme: "amber",
          mockupType: "editorial",
          overview:
            "A high-conversion digital showcase for boutique architectural developments in Phnom Penh, designed to feel like an interactive luxury magazine.",
          challenge:
            "Traditional property portals felt cluttered and failed to communicate the architectural craftsmanship of premium residences to international buyers.",
          solution:
            "Crafted a minimalist, typography-led interface with fluid transitions, interactive unit availability maps, and a streamlined private viewing booking flow.",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "pulse-health",
          category: "mobile",
          categoryLabel: "Mobile",
          title: "Pulse Telehealth & Booking App",
          shortDesc:
            "End-to-end patient portal for video consultations, digital prescriptions, and lab result tracking.",
          tags: ["React Native", "WebRTC", "TypeScript", "Node.js"],
          year: "2023",
          theme: "rose",
          mockupType: "mobile-health",
          overview:
            "Pulse connects patients with certified specialists in minutes through encrypted HD video calls and a unified electronic health record timeline.",
          challenge:
            "Patients faced long clinic wait times and misplaced paper prescriptions, while doctors needed a faster way to review medical history during calls.",
          solution:
            "Engineered a calm, accessible mobile interface with one-tap appointment reminders, encrypted WebRTC video rooms, and instant pharmacy prescription sharing.",
          liveUrl: "#",
          repoUrl: "#",
        },
      ],
    },
    skills: {
      badge: "Capabilities",
      title: "Skills & Tech Stack",
      subtitle:
        "A balanced blend of deep frontend engineering, reliable backend architecture, and human-centered product design.",
      cards: {
        frontend: {
          title: "Frontend Engineering",
          desc: "Building fast, accessible, and resilient user interfaces with modern component architectures.",
          items: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux / Zustand", "React Native", "Vite"],
        },
        backend: {
          title: "Backend & Cloud",
          desc: "Designing scalable APIs, real-time data pipelines, and secure cloud deployments.",
          items: ["Node.js", "PostgreSQL", "GraphQL", "Prisma ORM", "Docker", "AWS / Vercel", "Redis", "REST APIs"],
        },
        design: {
          title: "Design & Workflow",
          desc: "Translating complex user problems into intuitive, pixel-perfect visual systems.",
          items: ["Figma", "Design Systems", "Prototyping", "UI/UX Research", "WCAG Accessibility", "Git & CI/CD", "Storybook"],
        },
        strengths: {
          title: "Core Strengths",
          desc: "Engineering leadership and product thinking that elevate teams and ship on time.",
          items: ["Performance Optimization", "System Architecture", "Technical Mentorship", "Product Strategy", "Clean Code"],
        },
      },
    },
    experience: {
      badge: "Career Path",
      title: "Work Experience",
      subtitle: "Over 6 years of shipping production software for high-growth startups and enterprise teams.",
      items: [
        {
          period: "2023 — Present",
          role: "Senior Frontend Engineer & UI Lead",
          company: "Vanguard FinTech Asia",
          location: "Phnom Penh, Cambodia",
          points: [
            "Led a team of 5 frontend engineers to rebuild the core merchant analytics platform in React & TypeScript, improving Lighthouse performance scores from 62 to 98.",
            "Architected the company-wide Lumina Design System, reducing UI development overhead by 50% across 4 product squads.",
            "Collaborated directly with product and executive leadership to define quarterly roadmaps and technical standards.",
          ],
        },
        {
          period: "2021 — 2023",
          role: "Full-Stack Software Engineer",
          company: "Kroma Digital Studio",
          location: "Siem Reap / Remote",
          points: [
            "Delivered 15+ custom web and mobile applications for international clients across Singapore, Australia, and Cambodia.",
            "Engineered real-time booking engines and payment gateway integrations (Stripe, KHQR) processing $2M+ in annual volume.",
            "Mentored junior developers through structured code reviews and modern React best practices.",
          ],
        },
        {
          period: "2019 — 2021",
          role: "UI/UX Designer & Frontend Developer",
          company: "Mekong Creative Labs",
          location: "Phnom Penh, Cambodia",
          points: [
            "Designed high-converting web interfaces, interactive prototypes, and brand guidelines in Figma.",
            "Translated complex design mockups into responsive, cross-browser React and Tailwind CSS applications.",
            "Increased client conversion rates by an average of 34% through data-informed UX audits and A/B testing.",
          ],
        },
      ],
    },
    testimonials: {
      badge: "Kind Words",
      title: "Client Testimonials",
      subtitle: "Feedback from founders, product managers, and engineering leaders I have partnered with.",
      items: [
        {
          quote:
            "Sovann has a rare combination of deep engineering rigor and an extraordinary eye for design. He transformed our clunky dashboard into a product our customers genuinely love using every day.",
          name: "Dara Sokha",
          role: "VP of Product, Vanguard FinTech",
          initials: "DS",
        },
        {
          quote:
            "Working with Sovann felt effortless. He anticipated edge cases before we even noticed them, communicated clearly throughout the sprint, and delivered pixel-perfect React code ahead of schedule.",
          name: "Elena Vance",
          role: "Founder, Kroma Travel",
          initials: "EV",
        },
        {
          quote:
            "The design system Sovann built completely changed how our engineering team ships features. Our UI consistency skyrocketed and onboarding new developers is now twice as fast.",
          name: "Marcus Chen",
          role: "CTO, Nebula Workspace",
          initials: "MC",
        },
      ],
    },
    contact: {
      badge: "Get In Touch",
      title: "Let's build something extraordinary.",
      subtitle:
        "Whether you have a new product idea, need a senior engineer for your team, or want to elevate your existing interface — I'd love to hear from you.",
      copyEmail: "Copy Email",
      copied: "Copied!",
      locationLabel: "Based in",
      socialsLabel: "Connect with me",
      form: {
        name: "Your Name",
        namePlaceholder: "John Doe",
        email: "Email Address",
        emailPlaceholder: "john@company.com",
        subject: "Subject",
        subjectPlaceholder: "Project inquiry / Freelance opportunity",
        message: "Message",
        messagePlaceholder: "Tell me about your project, timeline, and goals...",
        submit: "Send Message",
        sending: "Sending...",
        successTitle: "Message Sent Successfully!",
        successDesc: "Thank you for reaching out. I'll review your message and get back to you within 24 hours.",
        sendAnother: "Send Another Message",
        errorRequired: "Please fill in all required fields with a valid email.",
      },
    },
    resume: {
      title: "Curriculum Vitae",
      subtitle: "Senior Full-Stack Engineer & UI/UX Designer",
      downloadBtn: "Print / Save PDF",
      summaryTitle: "Professional Summary",
      summary:
        "Results-driven Senior Software Engineer & UI/UX Designer with 6+ years of experience crafting scalable web applications, design systems, and mobile products. Proven track record of bridging design and engineering to deliver fast, accessible, and visually refined digital experiences.",
      educationTitle: "Education",
      education: [
        {
          degree: "B.Sc. in Computer Science & Engineering",
          school: "Royal University of Phnom Penh (RUPP)",
          year: "2015 — 2019",
        },
      ],
      languagesTitle: "Languages",
      languages: "Khmer (Native), English (Fluent)",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Crafted with React & Tailwind CSS.",
      backToTop: "Back to Top",
    },
  },
  km: {
    brand: {
      name: "Sovann.dev",
      fullName: "សុវណ្ណ រិទ្ធិ",
      role: "វិស្វករ Full-Stack ជាន់ខ្ពស់ និងអ្នករចនា UI/UX",
      location: "ភ្នំពេញ / សៀមរាប, កម្ពុជា",
      email: "hello@sovannrith.dev",
    },
    nav: {
      about: "អំពីខ្ញុំ",
      projects: "គម្រោង",
      skills: "ជំនាញ",
      experience: "បទពិសោធន៍",
      contact: "ទំនាក់ទំនង",
      hireMe: "ជួលខ្ញុំ",
    },
    hero: {
      status: "ទំនេរសម្រាប់គម្រោង និងឱកាសការងារថ្មីៗ",
      greeting: "សួស្តី! ខ្ញុំឈ្មោះ សុវណ្ណ រិទ្ធិ",
      headlineStart: "បង្កើតផលិតផលឌីជីថលដែល ",
      headlineAccent: "ទំនើប ស្អាត និងមានប្រសិទ្ធភាពខ្ពស់។",
      subtitle:
        "វិស្វករសូហ្វវែរជាន់ខ្ពស់ និងអ្នករចនាផលិតផល ដែលមានជំនាញច្បាស់លាស់លើ React, ការរចនា UI/UX កម្រិតខ្ពស់ និងការអភិវឌ្ឍប្រព័ន្ធ Web App ដែលមានល្បឿនលឿន និងសុវត្ថិភាព។",
      ctaWork: "មើលស្នាដៃរបស់ខ្ញុំ",
      ctaContact: "ទាក់ទងមកខ្ញុំ",
      ctaResume: "ប្រវត្តិរូបសង្ខេប (CV)",
      stats: [
        { value: "៦+", label: "ឆ្នាំនៃបទពិសោធន៍" },
        { value: "៤០+", label: "គម្រោងដែលបានបញ្ចប់" },
        { value: "២៥+", label: "អតិថិជនពេញចិត្ត" },
      ],
    },
    projects: {
      badge: "ស្នាដៃឆ្នើម",
      title: "គម្រោងដែលបានអនុវត្ត",
      subtitle:
        "បណ្តុំគម្រោង Web App, ប្រព័ន្ធរចនា (Design System) និងកម្មវិធីទូរស័ព្ទ ដែលត្រូវបានអភិវឌ្ឍដោយយកចិត្តទុកដាក់ខ្ពស់។",
      categories: [
        { id: "all", label: "ទាំងអស់" },
        { id: "webapp", label: "Web App" },
        { id: "uiux", label: "UI/UX" },
        { id: "mobile", label: "កម្មវិធីទូរស័ព្ទ" },
      ],
      detailsBtn: "ព័ត៌មានលម្អិត",
      liveBtn: "មើលគេហទំព័រផ្ទាល់",
      modal: {
        overview: "ទិដ្ឋភាពទូទៅនៃគម្រោង",
        challenge: "បញ្ហាប្រឈម",
        solution: "ដំណោះស្រាយ",
        techStack: "បច្ចេកវិទ្យាដែលបានប្រើ",
        close: "បិទផ្ទាំងនេះ",
      },
      items: [
        {
          id: "angkor-pay",
          category: "webapp",
          categoryLabel: "Web App",
          title: "ប្រព័ន្ធវិភាគហិរញ្ញវត្ថុ AngkorPay",
          shortDesc:
            "ផ្ទាំងគ្រប់គ្រងហិរញ្ញវត្ថុ និងការទូទាត់ KHQR តាមពេលវេលាជាក់ស្តែង សម្រាប់អាជីវកម្ម SME ជាង ១២,០០០ នៅកម្ពុជា។",
          tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind"],
          year: "2025",
          theme: "indigo",
          mockupType: "dashboard",
          overview:
            "AngkorPay គឺជាផ្ទាំងគ្រប់គ្រង FinTech ដ៏ទំនើបដែលជួយម្ចាស់អាជីវកម្មតាមដានការទូទាត់ KHQR ភ្លាមៗ គ្រប់គ្រងសាខាច្រើន និងបង្កើតរបាយការណ៍ពន្ធដោយស្វ័យប្រវត្តិ។",
          challenge:
            "ម្ចាស់អាជីវកម្មជួបការលំបាកក្នុងការផ្ទៀងផ្ទាត់ការបង់ប្រាក់ប្រចាំថ្ងៃតាមសាខាផ្សេងៗ ដែលធ្វើឱ្យចំណាយពេលយូរ និងងាយមានកំហុស។",
          solution:
            "បានបង្កើតផ្ទាំងគ្រប់គ្រង React ភ្ជាប់ជាមួយ WebSocket ដែលបង្ហាញទិន្នន័យភ្លាមៗ និងអាចទាញយករបាយការណ៍ PDF/CSV ដោយស្វ័យប្រវត្តិ ជួយកាត់បន្ថយពេលវេលាផ្ទៀងផ្ទាត់ដល់ ៧៨%។",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "lumina-ds",
          category: "uiux",
          categoryLabel: "UI/UX",
          title: "ប្រព័ន្ធរចនា Lumina Design System",
          shortDesc:
            "បណ្តុំ Component និង Design Token សម្រាប់ផលិតផល SaaS ចំនួន ៨ ដោយគោរពតាមស្តង់ដារ WCAG AAA។",
          tags: ["Figma", "React", "Storybook", "Radix UI", "CSS Tokens"],
          year: "2025",
          theme: "cyan",
          mockupType: "design-system",
          overview:
            "Lumina គឺជាប្រព័ន្ធរចនាខ្នាតធំដែលបង្កើតឡើងដើម្បីភ្ជាប់ការងាររវាងអ្នករចនា UI/UX និងវិស្វករ Frontend ឱ្យមានភាពស៊ីសង្វាក់គ្នា។",
          challenge:
            "ការរចនា UI មិនស៊ីសង្វាក់គ្នា និងការសរសេរកូដ CSS ដដែលៗនៅលើកម្មវិធីទាំង ៨ ធ្វើឱ្យការអភិវឌ្ឍមុខងារថ្មីៗមានភាពយឺតយ៉ាវ។",
          solution:
            "បានរៀបចំប្រព័ន្ធ Token នៅលើ Figma ភ្ជាប់ផ្ទាល់ទៅកាន់ React Component Library ចំនួន ៦៥+ ដែលជួយកាត់បន្ថយពេលវេលាអភិវឌ្ឍ UI ដល់ ៥០%។",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "kroma-travel",
          category: "mobile",
          categoryLabel: "កម្មវិធីទូរស័ព្ទ",
          title: "កម្មវិធីទេសចរណ៍ឆ្លាតវៃ Kroma",
          shortDesc:
            "កម្មវិធីរៀបចំផែនការធ្វើដំណើរដោយប្រើ AI និងផែនទីប្រាសាទបុរាណបែប Offline សម្រាប់ភ្ញៀវទេសចរនៅសៀមរាប។",
          tags: ["React Native", "Expo", "GraphQL", "Mapbox", "Zustand"],
          year: "2024",
          theme: "emerald",
          mockupType: "mobile",
          overview:
            "Kroma ជួយអ្នកដំណើរស្វែងរកផ្លូវទស្សនាប្រាសាទ កក់មគ្គុទ្ទេសក៍ទេសចរណ៍ និងប្រើប្រាស់ផែនទីបានទោះបីជាគ្មានអ៊ីនធឺណិតក៏ដោយ។",
          challenge:
            "ភ្ញៀវទេសចរតែងតែបាត់បង់សេវាអ៊ីនធឺណិតនៅតំបន់ប្រាសាទឆ្ងាយៗ ដែលធ្វើឱ្យកម្មវិធីផែនទីធម្មតាមិនអាចដំណើរការបាន។",
          solution:
            "បានអភិវឌ្ឍប្រព័ន្ធ Offline-First ដោយប្រើ SQLite និង Vector Maps រួមជាមួយ UI ដ៏ស្រស់ស្អាត ដែលទទួលបានការវាយតម្លៃ ៤.៩ ផ្កាយ។",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "nebula-ai",
          category: "webapp",
          categoryLabel: "Web App",
          title: "កម្មវិធីគ្រប់គ្រងឯកសារ Nebula AI",
          shortDesc:
            "ប្រព័ន្ធរក្សាទុកឯកសារក្រុមការងារដែលមាន AI ជួយសង្ខេប និងបកប្រែភាសាខ្មែរ-អង់គ្លេសភ្លាមៗ។",
          tags: ["Next.js", "Tailwind CSS", "OpenAI API", "WebSockets", "Prisma"],
          year: "2024",
          theme: "violet",
          mockupType: "workspace",
          overview:
            "Nebula រួមបញ្ចូលគ្នារវាងកម្មវិធីសរសេរឯកសារទំនើប និងបច្ចេកវិទ្យា AI ដើម្បីជួយក្រុមការងារសរសេរ បកប្រែ និងស្វែងរកទិន្នន័យបានរហ័ស។",
          challenge:
            "ក្រុមការងារដែលប្រើឯកសារពីរភាសា (ខ្មែរ និងអង់គ្លេស) ចំណាយពេលច្រើនក្នុងការបកប្រែ និងស្វែងរកឯកសារចាស់ៗ។",
          solution:
            "បានបង្កើត Command Palette (Cmd+K) រួមជាមួយប្រព័ន្ធស្វែងរកដោយ AI ដែលអាចឆ្លើយសំណួរពីឯកសារទាំងពីរភាសាបានក្នុងរយៈពេលប៉ុន្មានវិនាទី។",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "mekong-estate",
          category: "uiux",
          categoryLabel: "UI/UX",
          title: "គេហទំព័រអចលនទ្រព្យ Mekong Luxury",
          shortDesc:
            "បទពិសោធន៍ស្វែងរកអចលនទ្រព្យប្រណីត ជាមួយប្លង់ 3D និងកម្មវិធីគណនាការបង់រំលស់ដ៏ទំនើប។",
          tags: ["UI/UX Design", "React", "Framer Motion", "Three.js"],
          year: "2024",
          theme: "amber",
          mockupType: "editorial",
          overview:
            "គេហទំព័របង្ហាញគម្រោងអចលនទ្រព្យលំដាប់ខ្ពស់នៅភ្នំពេញ ដែលត្រូវបានរចនាឡើងដូចជាទស្សនាវដ្តីឌីជីថលដ៏ប្រណីត។",
          challenge:
            "គេហទំព័រអចលនទ្រព្យទូទៅមើលទៅរញ៉េរញ៉ៃ និងមិនអាចបង្ហាញពីភាពប្រណីតនៃស្ថាបត្យកម្មទៅកាន់អតិថិជនអន្តរជាតិបានល្អ។",
          solution:
            "បានរចនា UI បែប Minimalist ដោយផ្តោតលើរូបភាពស្អាត ចលនារលូន និងប្រព័ន្ធកក់ការណាត់ជួបមើលផ្ទះដ៏ងាយស្រួល។",
          liveUrl: "#",
          repoUrl: "#",
        },
        {
          id: "pulse-health",
          category: "mobile",
          categoryLabel: "កម្មវិធីទូរស័ព្ទ",
          title: "កម្មវិធីសុខភាព Pulse Telehealth",
          shortDesc:
            "កម្មវិធីពិគ្រោះសុខភាពតាមវីដេអូ ការចេញវេជ្ជបញ្ជាឌីជីថល និងការតាមដានលទ្ធផលពិនិត្យសុខភាព។",
          tags: ["React Native", "WebRTC", "TypeScript", "Node.js"],
          year: "2023",
          theme: "rose",
          mockupType: "mobile-health",
          overview:
            "Pulse ភ្ជាប់អ្នកជំងឺជាមួយគ្រូពេទ្យជំនាញក្នុងរយៈពេលប៉ុន្មាននាទីតាមរយៈការហៅវីដេអូកម្រិត HD ដែលមានសុវត្ថិភាពខ្ពស់។",
          challenge:
            "អ្នកជំងឺត្រូវរង់ចាំយូរនៅគ្លីនិក និងងាយបាត់បង់វេជ្ជបញ្ជាក្រដាស ខណៈគ្រូពេទ្យត្រូវការមើលប្រវត្តិជំងឺឱ្យបានរហ័ស។",
          solution:
            "បានបង្កើតកម្មវិធីទូរស័ព្ទដែលងាយស្រួលប្រើសម្រាប់គ្រប់វ័យ ជាមួយប្រព័ន្ធរំលឹកការណាត់ជួប និងការផ្ញើវេជ្ជបញ្ជាទៅឱសថស្ថានដោយផ្ទាល់។",
          liveUrl: "#",
          repoUrl: "#",
        },
      ],
    },
    skills: {
      badge: "សមត្ថភាពជំនាញ",
      title: "ជំនាញ និងបច្ចេកវិទ្យា",
      subtitle:
        "ការរួមបញ្ចូលគ្នារវាងវិស្វកម្ម Frontend កម្រិតខ្ពស់ ប្រព័ន្ធ Backend រឹងមាំ និងការរចនា UI/UX ដែលផ្តោតលើអ្នកប្រើប្រាស់។",
      cards: {
        frontend: {
          title: "វិស្វកម្ម Frontend",
          desc: "បង្កើតគេហទំព័រ និងកម្មវិធីដែលមានល្បឿនលឿន ស្អាត និងដំណើរការល្អលើគ្រប់ឧបករណ៍។",
          items: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux / Zustand", "React Native", "Vite"],
        },
        backend: {
          title: "Backend និង Cloud",
          desc: "រចនាប្រព័ន្ធ API ទិន្នន័យតាមពេលវេលាជាក់ស្តែង និងការដាក់ឱ្យដំណើរការលើ Cloud ប្រកបដោយសុវត្ថិភាព។",
          items: ["Node.js", "PostgreSQL", "GraphQL", "Prisma ORM", "Docker", "AWS / Vercel", "Redis", "REST APIs"],
        },
        design: {
          title: "ការរចនា និងដំណើរការការងារ",
          desc: "ប្រែក្លាយបញ្ហាស្មុគស្មាញទៅជាការរចនាដ៏សាមញ្ញ ទាក់ទាញ និងងាយស្រួលប្រើប្រាស់។",
          items: ["Figma", "Design Systems", "Prototyping", "UI/UX Research", "WCAG Accessibility", "Git & CI/CD", "Storybook"],
        },
        strengths: {
          title: "ចំណុចខ្លាំងស្នូល",
          desc: "ភាពជាអ្នកដឹកនាំផ្នែកបច្ចេកទេស និងការគិតគូរពីគុណភាពផលិតផលដើម្បីសម្រេចគោលដៅទាន់ពេល។",
          items: ["បង្កើនល្បឿនគេហទំព័រ", "រចនាស្ថាបត្យកម្មប្រព័ន្ធ", "ការបណ្តុះបណ្តាលក្រុម", "យុទ្ធសាស្ត្រផលិតផល", "Clean Code"],
        },
      },
    },
    experience: {
      badge: "ដំណើរការងារ",
      title: "បទពិសោធន៍ការងារ",
      subtitle: "បទពិសោធន៍ជាង ៦ ឆ្នាំក្នុងការអភិវឌ្ឍផលិតផលឌីជីថលសម្រាប់ក្រុមហ៊ុន Startup និងសហគ្រាសធំៗ។",
      items: [
        {
          period: "២០២៣ — បច្ចុប្បន្ន",
          role: "វិស្វករ Frontend ជាន់ខ្ពស់ និងប្រធានក្រុម UI",
          company: "Vanguard FinTech Asia",
          location: "ភ្នំពេញ, កម្ពុជា",
          points: [
            "ដឹកនាំក្រុមវិស្វករ Frontend ៥ នាក់ ក្នុងការបង្កើតផ្ទាំងវិភាគហិរញ្ញវត្ថុឡើងវិញដោយប្រើ React & TypeScript បង្កើនពិន្ទុល្បឿន Lighthouse ពី ៦២ ដល់ ៩៨។",
            "បង្កើតប្រព័ន្ធរចនា Lumina Design System ដែលជួយកាត់បន្ថយពេលវេលាអភិវឌ្ឍ UI ដល់ ៥០% នៅទូទាំងក្រុមហ៊ុន។",
            "សហការផ្ទាល់ជាមួយថ្នាក់ដឹកនាំដើម្បីកំណត់ផែនទីបង្ហាញផ្លូវផលិតផល និងស្តង់ដារកូដ។",
          ],
        },
        {
          period: "២០២១ — ២០២៣",
          role: "វិស្វករ Full-Stack",
          company: "Kroma Digital Studio",
          location: "សៀមរាប / ធ្វើការពីចម្ងាយ",
          points: [
            "បានអភិវឌ្ឍគេហទំព័រ និងកម្មវិធីទូរស័ព្ទជាង ១៥ គម្រោងសម្រាប់អតិថិជននៅសិង្ហបុរី អូស្ត្រាលី និងកម្ពុជា។",
            "បង្កើតប្រព័ន្ធកក់សេវាកម្ម និងការភ្ជាប់ប្រព័ន្ធទូទាត់ (Stripe, KHQR) ដែលមានទំហំប្រតិបត្តិការជាង ២ លានដុល្លារក្នុងមួយឆ្នាំ។",
            "ជួយណែនាំ និងត្រួតពិនិត្យកូដសម្រាប់វិស្វករជំនាន់ថ្មីលើបច្ចេកវិទ្យា React។",
          ],
        },
        {
          period: "២០១៩ — ២០២១",
          role: "អ្នករចនា UI/UX និងអភិវឌ្ឍ Frontend",
          company: "Mekong Creative Labs",
          location: "ភ្នំពេញ, កម្ពុជា",
          points: [
            "រចនាគេហទំព័រ Prototype និងអត្តសញ្ញាណម៉ាកយីហោនៅលើកម្មវិធី Figma។",
            "បំប្លែងការរចនាស្មុគស្មាញទៅជាគេហទំព័រ Responsive ដោយប្រើ React និង Tailwind CSS។",
            "ជួយបង្កើនអត្រាអតិថិជនរបស់ដៃគូជាមធ្យម ៣៤% តាមរយៈការកែលម្អ UX ឱ្យកាន់តែងាយស្រួលប្រើ។",
          ],
        },
      ],
    },
    testimonials: {
      badge: "មតិអតិថិជន",
      title: "ការវាយតម្លៃពីដៃគូសហការ",
      subtitle: "មតិយោបល់ពិតៗពីស្ថាបនិក ប្រធានគ្រប់គ្រងផលិតផល និងប្រធានផ្នែកបច្ចេកវិទ្យាដែលធ្លាប់ធ្វើការជាមួយគ្នា។",
      items: [
        {
          quote:
            "សុវណ្ណ មានសមត្ថភាពពិសេសទាំងផ្នែកសរសេរកូដ និងការរចនាដ៏ប្រណីត។ គាត់បានប្រែក្លាយប្រព័ន្ធចាស់របស់យើងទៅជាផលិតផលដែលអតិថិជនពេញចិត្តប្រើប្រាស់ជារៀងរាល់ថ្ងៃ។",
          name: "តារា សុខា",
          role: "VP of Product, Vanguard FinTech",
          initials: "តស",
        },
        {
          quote:
            "ការធ្វើការជាមួយ សុវណ្ណ ពិតជារលូនណាស់។ គាត់តែងតែគិតគូរលម្អិត ទំនាក់ទំនងច្បាស់លាស់ និងបញ្ចប់កូដ React យ៉ាងស្អាតមុនពេលកំណត់។",
          name: "Elena Vance",
          role: "ស្ថាបនិក, Kroma Travel",
          initials: "EV",
        },
        {
          quote:
            "Design System ដែល សុវណ្ណ បានបង្កើតបានផ្លាស់ប្តូររបៀបធ្វើការរបស់ក្រុមយើងទាំងស្រុង។ គុណភាព UI កាន់តែប្រសើរ ហើយការងារកាន់តែលឿនជាងមុនទ្វេដង។",
          name: "Marcus Chen",
          role: "CTO, Nebula Workspace",
          initials: "MC",
        },
      ],
    },
    contact: {
      badge: "ទំនាក់ទំនង",
      title: "តោះ! បង្កើតគម្រោងដ៏អស្ចារ្យជាមួយគ្នា។",
      subtitle:
        "មិនថាអ្នកមានគំនិតផលិតផលថ្មី កំពុងស្វែងរកវិស្វករជាន់ខ្ពស់សម្រាប់ក្រុម ឬចង់កែលម្អគេហទំព័រឱ្យកាន់តែទាក់ទាញ — ខ្ញុំរីករាយនឹងស្តាប់ពីអ្នក។",
      copyEmail: "ចម្លងអ៊ីមែល",
      copied: "បានចម្លង!",
      locationLabel: "ទីតាំង",
      socialsLabel: "បណ្តាញសង្គម",
      form: {
        name: "ឈ្មោះរបស់អ្នក",
        namePlaceholder: "សុខ ដារ៉ា",
        email: "អាសយដ្ឋានអ៊ីមែល",
        emailPlaceholder: "dara@company.com",
        subject: "ប្រធានបទ",
        subjectPlaceholder: "សាកសួរអំពីគម្រោង / ឱកាសការងារ",
        message: "សាររបស់អ្នក",
        messagePlaceholder: "សូមរៀបរាប់ខ្លីៗអំពីគម្រោង និងគោលដៅរបស់អ្នក...",
        submit: "ផ្ញើសារឥឡូវនេះ",
        sending: "កំពុងផ្ញើ...",
        successTitle: "ផ្ញើសារបានជោគជ័យ!",
        successDesc: "អរគុណសម្រាប់ការទាក់ទងមកខ្ញុំ។ ខ្ញុំនឹងពិនិត្យ និងឆ្លើយតបទៅអ្នកវិញក្នុងរយៈពេល ២៤ ម៉ោង។",
        sendAnother: "ផ្ញើសារម្តងទៀត",
        errorRequired: "សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់ និងអ៊ីមែលឱ្យបានត្រឹមត្រូវ។",
      },
    },
    resume: {
      title: "ប្រវត្តិរូបសង្ខេប (CV)",
      subtitle: "វិស្វករ Full-Stack ជាន់ខ្ពស់ និងអ្នករចនា UI/UX",
      downloadBtn: "បោះពុម្ព / រក្សាទុក PDF",
      summaryTitle: "សេចក្តីសង្ខេបអំពីខ្លួន",
      summary:
        "វិស្វករសូហ្វវែរជាន់ខ្ពស់ និងអ្នករចនា UI/UX ដែលមានបទពិសោធន៍ជាង ៦ ឆ្នាំក្នុងការបង្កើត Web Application, Design System និងកម្មវិធីទូរស័ព្ទកម្រិតខ្ពស់។ មានសមត្ថភាពផ្សារភ្ជាប់ការរចនា និងការសរសេរកូដដើម្បីបង្កើតផលិតផលដែលលឿន និងទាក់ទាញ។",
      educationTitle: "ការអប់រំ",
      education: [
        {
          degree: "បរិញ្ញាបត្រ វិទ្យាសាស្ត្រកុំព្យូទ័រ (Computer Science)",
          school: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)",
          year: "២០១៥ — ២០១៩",
        },
      ],
      languagesTitle: "ភាសា",
      languages: "ភាសាខ្មែរ (ភាសាកំណើត), ភាសាអង់គ្លេស (ស្ទាត់ជំនាញ)",
    },
    footer: {
      rights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      builtWith: "បង្កើតដោយ React និង Tailwind CSS។",
      backToTop: "ត្រឡប់ទៅលើ",
    },
  },
} as const;

type ProjectItem = (typeof CONTENT)["en"]["projects"]["items"][number] | (typeof CONTENT)["km"]["projects"]["items"][number];

const ProjectThumbnail = ({
  type,
  theme,
  darkMode,
}: {
  type: string;
  theme: string;
  darkMode: boolean;
}) => {
  const gradients: Record<string, string> = {
    indigo: "from-indigo-600/30 via-blue-600/20 to-violet-600/30",
    cyan: "from-cyan-500/30 via-sky-500/20 to-indigo-500/30",
    emerald: "from-emerald-500/30 via-teal-500/20 to-cyan-500/30",
    violet: "from-violet-600/30 via-purple-600/20 to-fuchsia-600/30",
    amber: "from-amber-500/30 via-orange-500/20 to-rose-500/30",
    rose: "from-rose-500/30 via-pink-500/20 to-purple-500/30",
  };

  const accentBg: Record<string, string> = {
    indigo: "bg-indigo-500",
    cyan: "bg-cyan-500",
    emerald: "bg-emerald-500",
    violet: "bg-violet-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  };

  const surface = darkMode
    ? "bg-zinc-950/90 border-zinc-800/90"
    : "bg-white/95 border-zinc-200/90 shadow-lg";

  const mutedBar = darkMode ? "bg-zinc-800" : "bg-zinc-200";
  const softBar = darkMode ? "bg-zinc-900" : "bg-zinc-100";

  return (
    <div
      className={`relative h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br ${
        gradients[theme] || gradients.indigo
      } p-5 flex items-center justify-center border ${
        darkMode ? "border-zinc-800/60" : "border-zinc-200/80"
      }`}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />

      {type === "dashboard" && (
        <div className={`relative z-10 w-full max-w-[260px] rounded-lg border p-3 ${surface} transition-transform duration-500 group-hover:-translate-y-1`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500/80" />
              <span className="h-2 w-2 rounded-full bg-amber-500/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
            </div>
            <div className={`h-2 w-14 rounded-full ${mutedBar}`} />
          </div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`rounded-md p-2 ${softBar}`}>
                <div className={`h-1.5 w-8 rounded ${mutedBar} mb-1.5`} />
                <div className={`h-2.5 w-10 rounded ${i === 1 ? accentBg[theme] : mutedBar}`} />
              </div>
            ))}
          </div>
          <div className={`h-14 w-full rounded-md p-2 flex items-end gap-1.5 ${softBar}`}>
            {[40, 65, 50, 85, 70, 95, 60, 80].map((h, idx) => (
              <div
                key={idx}
                className={`flex-1 rounded-t-sm ${idx === 5 ? accentBg[theme] : mutedBar}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      )}

      {type === "design-system" && (
        <div className={`relative z-10 w-full max-w-[260px] rounded-lg border p-3.5 ${surface} transition-transform duration-500 group-hover:-translate-y-1`}>
          <div className="flex items-center gap-2 mb-3">
            <div className={`h-6 w-6 rounded-md ${accentBg[theme]} flex items-center justify-center text-white text-[10px] font-bold`}>
              Aa
            </div>
            <div className="space-y-1">
              <div className={`h-2 w-20 rounded ${mutedBar}`} />
              <div className={`h-1.5 w-12 rounded ${softBar}`} />
            </div>
          </div>
          <div className="flex gap-1.5 mb-3">
            <span className="h-5 flex-1 rounded-md bg-cyan-500" />
            <span className="h-5 flex-1 rounded-md bg-indigo-500" />
            <span className="h-5 flex-1 rounded-md bg-emerald-500" />
            <span className="h-5 flex-1 rounded-md bg-zinc-700" />
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className={`h-6 flex-1 rounded-md ${accentBg[theme]} opacity-90`} />
            <div className={`h-6 flex-1 rounded-md border ${darkMode ? "border-zinc-700" : "border-zinc-300"}`} />
          </div>
        </div>
      )}

      {(type === "mobile" || type === "mobile-health") && (
        <div className={`relative z-10 w-32 rounded-2xl border-2 p-2.5 ${surface} transition-transform duration-500 group-hover:-translate-y-1.5`}>
          <div className={`mx-auto mb-2.5 h-1 w-10 rounded-full ${mutedBar}`} />
          <div className={`h-14 w-full rounded-xl ${accentBg[theme]} opacity-85 p-2 mb-2 flex flex-col justify-end`}>
            <div className="h-1.5 w-12 rounded bg-white/80 mb-1" />
            <div className="h-1.5 w-8 rounded bg-white/50" />
          </div>
          <div className="space-y-1.5">
            <div className={`h-5 w-full rounded-lg ${softBar} flex items-center px-2 gap-1.5`}>
              <div className={`h-2.5 w-2.5 rounded-full ${accentBg[theme]}`} />
              <div className={`h-1.5 w-14 rounded ${mutedBar}`} />
            </div>
            <div className={`h-5 w-full rounded-lg ${softBar} flex items-center px-2 gap-1.5`}>
              <div className={`h-2.5 w-2.5 rounded-full ${mutedBar}`} />
              <div className={`h-1.5 w-10 rounded ${mutedBar}`} />
            </div>
          </div>
        </div>
      )}

      {type === "workspace" && (
        <div className={`relative z-10 w-full max-w-[260px] rounded-lg border p-3 ${surface} transition-transform duration-500 group-hover:-translate-y-1`}>
          <div className="flex gap-2.5">
            <div className={`w-14 rounded-md p-1.5 space-y-1.5 ${softBar}`}>
              <div className={`h-2 w-full rounded ${accentBg[theme]}`} />
              <div className={`h-1.5 w-8 rounded ${mutedBar}`} />
              <div className={`h-1.5 w-10 rounded ${mutedBar}`} />
              <div className={`h-1.5 w-7 rounded ${mutedBar}`} />
            </div>
            <div className="flex-1 space-y-2 py-0.5">
              <div className={`h-2.5 w-24 rounded ${mutedBar}`} />
              <div className={`h-1.5 w-full rounded ${softBar}`} />
              <div className={`h-1.5 w-5/6 rounded ${softBar}`} />
              <div className={`mt-2 rounded-md border p-1.5 ${darkMode ? "border-violet-500/40 bg-violet-500/10" : "border-violet-200 bg-violet-50"}`}>
                <div className={`h-1.5 w-16 rounded ${accentBg[theme]} mb-1`} />
                <div className={`h-1.5 w-24 rounded ${mutedBar}`} />
              </div>
            </div>
          </div>
        </div>
      )}

      {type === "editorial" && (
        <div className={`relative z-10 w-full max-w-[260px] rounded-lg border p-3.5 ${surface} transition-transform duration-500 group-hover:-translate-y-1`}>
          <div className="grid grid-cols-5 gap-2.5 items-center">
            <div className="col-span-3 space-y-2">
              <div className={`h-1.5 w-10 rounded ${accentBg[theme]}`} />
              <div className={`h-3 w-full rounded ${mutedBar}`} />
              <div className={`h-3 w-3/4 rounded ${mutedBar}`} />
              <div className={`h-1.5 w-5/6 rounded ${softBar}`} />
            </div>
            <div className="col-span-2 h-24 rounded-lg bg-gradient-to-b from-amber-500/70 to-orange-600/80" />
          </div>
        </div>
      )}
    </div>
  );
};

export default function SovannPortfolioDemoPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [lang, setLang] = useState<"en" | "km">("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formError, setFormError] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const t = CONTENT[lang];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setShowResumeModal(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject || showResumeModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject, showResumeModal]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(t.brand.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !formData.name.trim() ||
      !emailRegex.test(formData.email.trim()) ||
      !formData.message.trim()
    ) {
      setFormError(t.contact.form.errorRequired);
      return;
    }
    setFormError("");
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 800);
  };

  const filteredProjects =
    activeCategory === "all"
      ? t.projects.items
      : t.projects.items.filter((p) => p.category === activeCategory);

  const bgMain = darkMode ? "bg-zinc-950 text-zinc-100" : "bg-zinc-50 text-zinc-900";
  const cardBg = darkMode
    ? "bg-zinc-900/50 border-zinc-800/80 hover:border-zinc-700/90"
    : "bg-white border-zinc-200/90 hover:border-zinc-300 shadow-sm hover:shadow-md";
  const mutedText = darkMode ? "text-zinc-400" : "text-zinc-600";
  const subtleBorder = darkMode ? "border-zinc-800/80" : "border-zinc-200/80";
  const pillBg = darkMode
    ? "bg-zinc-900 border-zinc-800 text-zinc-300"
    : "bg-zinc-100 border-zinc-200 text-zinc-700";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bgMain}`}>
      <header
        className={`sticky top-16 z-30 border-b backdrop-blur-xl transition-colors duration-300 ${
          darkMode
            ? "bg-zinc-950/75 border-zinc-800/70"
            : "bg-white/75 border-zinc-200/80"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              SR
            </div>
            <span className="font-bold tracking-tight text-base">{t.brand.name}</span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: "about", label: t.nav.about },
              { id: "projects", label: t.nav.projects },
              { id: "skills", label: t.nav.skills },
              { id: "experience", label: t.nav.experience },
              { id: "contact", label: t.nav.contact },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  darkMode
                    ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "km" : "en")}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                darkMode
                  ? "border-zinc-800 bg-zinc-900/80 text-zinc-200 hover:border-zinc-700"
                  : "border-zinc-200 bg-zinc-100 text-zinc-800 hover:bg-zinc-200/70"
              }`}
            >
              <Globe className="h-3.5 w-3.5 text-indigo-400" />
              <span>{lang === "en" ? "ខ្មែរ" : "EN"}</span>
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-all ${
                darkMode
                  ? "border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-amber-300"
                  : "border-zinc-200 bg-zinc-100 text-zinc-700 hover:text-indigo-600"
              }`}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-all"
            >
              {t.nav.hireMe}
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden flex h-9 w-9 items-center justify-center rounded-lg border ${
                darkMode ? "border-zinc-800 bg-zinc-900 text-zinc-200" : "border-zinc-200 bg-zinc-100 text-zinc-800"
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={`md:hidden border-t px-4 py-4 space-y-1 ${darkMode ? "bg-zinc-950 border-zinc-800" : "bg-white border-zinc-200"}`}>
            {[
              { id: "about", label: t.nav.about },
              { id: "projects", label: t.nav.projects },
              { id: "skills", label: t.nav.skills },
              { id: "experience", label: t.nav.experience },
              { id: "contact", label: t.nav.contact },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  darkMode ? "text-zinc-300 hover:bg-zinc-900" : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section id="about" className="pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="max-w-3xl">
            <div className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-medium mb-8 ${darkMode ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300" : "border-emerald-600/20 bg-emerald-50 text-emerald-700"}`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {t.hero.status}
            </div>

            <p className="text-sm sm:text-base font-semibold text-indigo-500 mb-3 tracking-wide">
              {t.hero.greeting} — {t.brand.role}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6">
              {t.hero.headlineStart}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                {t.hero.headlineAccent}
              </span>
            </h1>

            <p className={`text-base sm:text-lg leading-relaxed max-w-2xl mb-10 ${mutedText}`}>
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-14">
              <button
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 transition-all"
              >
                {t.hero.ctaWork}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all ${darkMode ? "border-zinc-800 bg-zinc-900/80 text-zinc-100 hover:bg-zinc-900" : "border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"}`}
              >
                <Mail className="h-4 w-4 text-indigo-400" />
                {t.hero.ctaContact}
              </button>

              <button
                onClick={() => setShowResumeModal(true)}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-all ${darkMode ? "border-zinc-800/80 text-zinc-300 hover:text-white" : "border-zinc-200 text-zinc-700 hover:text-zinc-900"}`}
              >
                <FileText className="h-4 w-4" />
                {t.hero.ctaResume}
              </button>
            </div>

            <div className={`grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t ${subtleBorder}`}>
              {t.hero.stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">{stat.value}</div>
                  <div className={`text-xs sm:text-sm mt-1 ${mutedText}`}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className={`py-20 border-t ${subtleBorder}`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-2">
                <Layers className="h-3.5 w-3.5" />
                {t.projects.badge}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.projects.title}</h2>
              <p className={`mt-3 max-w-xl text-sm sm:text-base ${mutedText}`}>{t.projects.subtitle}</p>
            </div>

            <div className={`inline-flex flex-wrap gap-1.5 rounded-xl border p-1.5 self-start ${darkMode ? "bg-zinc-900/80 border-zinc-800" : "bg-zinc-100 border-zinc-200"}`}>
              {t.projects.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                    activeCategory === cat.id
                      ? "bg-indigo-600 text-white shadow-sm"
                      : darkMode
                      ? "text-zinc-400 hover:text-zinc-100"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article key={project.id} className={`group flex flex-col rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 ${cardBg}`}>
                <ProjectThumbnail type={project.mockupType} theme={project.theme} darkMode={darkMode} />
                <div className="flex flex-col flex-1 pt-5 px-1">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-indigo-500">{project.categoryLabel}</span>
                    <span className={mutedText}>{project.year}</span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight mb-2 group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                  <p className={`text-sm leading-relaxed mb-4 flex-1 ${mutedText}`}>{project.shortDesc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${pillBg}`}>{tag}</span>
                    ))}
                  </div>
                  <div className={`flex items-center justify-between pt-4 border-t ${subtleBorder}`}>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-500 hover:text-indigo-400 transition-colors"
                    >
                      {t.projects.detailsBtn}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setSelectedProject(project)} className={`p-2 rounded-lg ${darkMode ? "text-zinc-400 hover:text-white hover:bg-zinc-800" : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"}`}>
                        <Github className="h-4 w-4" />
                      </button>
                      <button onClick={() => setSelectedProject(project)} className={`p-2 rounded-lg ${darkMode ? "text-zinc-400 hover:text-white hover:bg-zinc-800" : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"}`}>
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className={`py-20 border-t ${subtleBorder}`}>
          <div className="mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-2">
              <Terminal className="h-3.5 w-3.5" />
              {t.skills.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.skills.title}</h2>
            <p className={`mt-3 max-w-2xl text-sm sm:text-base ${mutedText}`}>{t.skills.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className={`md:col-span-7 rounded-2xl border p-6 sm:p-7 ${cardBg}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400"><Code2 className="h-5 w-5" /></div>
                <h3 className="text-lg font-bold">{t.skills.cards.frontend.title}</h3>
              </div>
              <p className={`text-sm mb-6 ${mutedText}`}>{t.skills.cards.frontend.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.skills.cards.frontend.items.map((skill) => (
                  <span key={skill} className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${pillBg}`}>{skill}</span>
                ))}
              </div>
            </div>

            <div className={`md:col-span-5 rounded-2xl border p-6 sm:p-7 ${cardBg}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400"><Server className="h-5 w-5" /></div>
                <h3 className="text-lg font-bold">{t.skills.cards.backend.title}</h3>
              </div>
              <p className={`text-sm mb-6 ${mutedText}`}>{t.skills.cards.backend.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.skills.cards.backend.items.map((skill) => (
                  <span key={skill} className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${pillBg}`}>{skill}</span>
                ))}
              </div>
            </div>

            <div className={`md:col-span-5 rounded-2xl border p-6 sm:p-7 ${cardBg}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400"><Palette className="h-5 w-5" /></div>
                <h3 className="text-lg font-bold">{t.skills.cards.design.title}</h3>
              </div>
              <p className={`text-sm mb-6 ${mutedText}`}>{t.skills.cards.design.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.skills.cards.design.items.map((skill) => (
                  <span key={skill} className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${pillBg}`}>{skill}</span>
                ))}
              </div>
            </div>

            <div className={`md:col-span-7 rounded-2xl border p-6 sm:p-7 ${cardBg}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400"><Sparkles className="h-5 w-5" /></div>
                <h3 className="text-lg font-bold">{t.skills.cards.strengths.title}</h3>
              </div>
              <p className={`text-sm mb-6 ${mutedText}`}>{t.skills.cards.strengths.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.skills.cards.strengths.items.map((skill) => (
                  <span key={skill} className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${pillBg}`}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className={`py-20 border-t ${subtleBorder}`}>
          <div className="mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-2">
              <Briefcase className="h-3.5 w-3.5" />
              {t.experience.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.experience.title}</h2>
            <p className={`mt-3 max-w-2xl text-sm sm:text-base ${mutedText}`}>{t.experience.subtitle}</p>
          </div>

          <div className="relative space-y-8 before:absolute before:inset-y-2 before:left-[15px] sm:before:left-[19px] before:w-px before:bg-gradient-to-b before:from-indigo-500 before:via-zinc-700 before:to-transparent">
            {t.experience.items.map((exp, idx) => (
              <div key={idx} className="relative pl-12 sm:pl-14">
                <span className={`absolute left-2 sm:left-3 top-6 flex h-4 w-4 items-center justify-center rounded-full ring-4 ${darkMode ? "ring-zinc-950" : "ring-zinc-50"} ${idx === 0 ? "bg-indigo-500" : "bg-zinc-600"}`} />
                <div className={`rounded-2xl border p-6 sm:p-7 ${cardBg}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight">{exp.role}</h3>
                      <p className="text-sm font-semibold text-indigo-500">{exp.company} <span className={`font-normal ${mutedText}`}>• {exp.location}</span></p>
                    </div>
                    <span className={`inline-flex self-start sm:self-center rounded-full border px-3 py-1 text-xs font-medium ${pillBg}`}>{exp.period}</span>
                  </div>
                  <ul className="space-y-2.5">
                    {exp.points.map((point, pIdx) => (
                      <li key={pIdx} className={`flex items-start gap-2.5 text-sm leading-relaxed ${mutedText}`}>
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={`py-20 border-t ${subtleBorder}`}>
          <div className="mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-2">
              <Quote className="h-3.5 w-3.5" />
              {t.testimonials.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{t.testimonials.title}</h2>
            <p className={`mt-3 max-w-2xl text-sm sm:text-base ${mutedText}`}>{t.testimonials.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.testimonials.items.map((item, idx) => (
              <div key={idx} className={`flex flex-col justify-between rounded-2xl border p-6 ${cardBg}`}>
                <div>
                  <Quote className="h-7 w-7 text-indigo-500/40 mb-4" />
                  <p className={`text-sm leading-relaxed mb-6 ${mutedText}`}>&ldquo;{item.quote}&rdquo;</p>
                </div>
                <div className={`flex items-center gap-3 pt-4 border-t ${subtleBorder}`}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-bold text-white shrink-0">{item.initials}</div>
                  <div>
                    <div className="text-sm font-bold">{item.name}</div>
                    <div className={`text-xs ${mutedText}`}>{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className={`py-20 border-t ${subtleBorder}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-2">
                  <Mail className="h-3.5 w-3.5" />
                  {t.contact.badge}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t.contact.title}</h2>
                <p className={`text-sm sm:text-base leading-relaxed mb-8 ${mutedText}`}>{t.contact.subtitle}</p>

                <div className={`rounded-2xl border p-4 mb-6 ${cardBg}`}>
                  <div className={`text-xs font-medium mb-1.5 ${mutedText}`}>Email</div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-sm sm:text-base truncate">{t.brand.email}</span>
                    <button
                      onClick={handleCopyEmail}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all shrink-0 ${copiedEmail ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" : "bg-indigo-600 text-white hover:bg-indigo-500"}`}
                    >
                      {copiedEmail ? <><Check className="h-3.5 w-3.5" />{t.contact.copied}</> : <><Copy className="h-3.5 w-3.5" />{t.contact.copyEmail}</>}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-8">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${pillBg}`}><MapPin className="h-4 w-4 text-indigo-400" /></div>
                  <div>
                    <div className={`text-xs ${mutedText}`}>{t.contact.locationLabel}</div>
                    <div className="text-sm font-semibold">{t.brand.location}</div>
                  </div>
                </div>
              </div>

              <div>
                <div className={`text-xs font-semibold uppercase tracking-wider mb-3 ${mutedText}`}>{t.contact.socialsLabel}</div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { name: "GitHub", icon: Github, href: "https://github.com" },
                    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
                    { name: "Telegram", icon: Send, href: "https://t.me" },
                    { name: "Dribbble", icon: Globe, href: "https://dribbble.com" },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold ${cardBg}`}>
                        <Icon className="h-4 w-4 text-indigo-400" />
                        {social.name}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className={`rounded-2xl border p-6 sm:p-8 ${cardBg}`}>
                {formStatus === "success" ? (
                  <div className="py-12 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400"><CheckCircle2 className="h-8 w-8" /></div>
                    <h3 className="text-xl font-bold mb-2">{t.contact.form.successTitle}</h3>
                    <p className={`text-sm max-w-md mx-auto mb-6 ${mutedText}`}>{t.contact.form.successDesc}</p>
                    <button onClick={() => setFormStatus("idle")} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
                      {t.contact.form.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold mb-2">{t.contact.form.name} *</label>
                        <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder={t.contact.form.namePlaceholder} className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${darkMode ? "bg-zinc-950/70 border-zinc-800 text-zinc-100" : "bg-zinc-50 border-zinc-200 text-zinc-900"}`} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-2">{t.contact.form.email} *</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder={t.contact.form.emailPlaceholder} className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${darkMode ? "bg-zinc-950/70 border-zinc-800 text-zinc-100" : "bg-zinc-50 border-zinc-200 text-zinc-900"}`} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-2">{t.contact.form.subject}</label>
                      <input type="text" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} placeholder={t.contact.form.subjectPlaceholder} className={`w-full rounded-xl border px-4 py-3 text-sm outline-none ${darkMode ? "bg-zinc-950/70 border-zinc-800 text-zinc-100" : "bg-zinc-50 border-zinc-200 text-zinc-900"}`} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-2">{t.contact.form.message} *</label>
                      <textarea rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={t.contact.form.messagePlaceholder} className={`w-full rounded-xl border px-4 py-3 text-sm outline-none resize-none ${darkMode ? "bg-zinc-950/70 border-zinc-800 text-zinc-100" : "bg-zinc-50 border-zinc-200 text-zinc-900"}`} />
                    </div>
                    {formError && <p className="text-xs font-medium text-rose-400">{formError}</p>}
                    <button type="submit" disabled={formStatus === "submitting"} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
                      <Send className="h-4 w-4" />
                      {formStatus === "submitting" ? t.contact.form.sending : t.contact.form.submit}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className={`border-t ${subtleBorder}`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className={`text-xs sm:text-sm ${mutedText}`}>© {new Date().getFullYear()} {t.brand.fullName}. {t.footer.rights}</div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold ${cardBg}`}>
            {t.footer.backToTop}
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4" onClick={() => setSelectedProject(null)}>
          <div className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 shadow-2xl ${darkMode ? "bg-zinc-950 border-zinc-800 text-zinc-100" : "bg-white border-zinc-200 text-zinc-900"}`} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedProject(null)} className={`absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border ${darkMode ? "border-zinc-800 bg-zinc-900 text-zinc-400" : "border-zinc-200 bg-zinc-100 text-zinc-600"}`}>
              <X className="h-4 w-4" />
            </button>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">{selectedProject.categoryLabel} • {selectedProject.year}</span>
              <h3 className="text-2xl font-bold tracking-tight mt-1 pr-10">{selectedProject.title}</h3>
            </div>
            <div className="mb-6"><ProjectThumbnail type={selectedProject.mockupType} theme={selectedProject.theme} darkMode={darkMode} /></div>
            <div className="space-y-5">
              <div><h4 className="text-sm font-bold mb-1.5">{t.projects.modal.overview}</h4><p className={`text-sm leading-relaxed ${mutedText}`}>{selectedProject.overview}</p></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`rounded-xl border p-4 ${cardBg}`}><h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-2">{t.projects.modal.challenge}</h4><p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{selectedProject.challenge}</p></div>
                <div className={`rounded-xl border p-4 ${cardBg}`}><h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">{t.projects.modal.solution}</h4><p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{selectedProject.solution}</p></div>
              </div>
              <div>
                <h4 className="text-sm font-bold mb-2.5">{t.projects.modal.techStack}</h4>
                <div className="flex flex-wrap gap-2">{selectedProject.tags.map((tag) => (<span key={tag} className={`rounded-lg border px-3 py-1 text-xs font-medium ${pillBg}`}>{tag}</span>))}</div>
              </div>
            </div>
            <div className={`mt-8 pt-5 border-t flex justify-end ${subtleBorder}`}>
              <button onClick={() => setSelectedProject(null)} className={`rounded-xl border px-4 py-2 text-sm font-semibold ${darkMode ? "border-zinc-800 bg-zinc-900 text-zinc-200" : "border-zinc-200 bg-zinc-100 text-zinc-800"}`}>{t.projects.modal.close}</button>
            </div>
          </div>
        </div>
      )}

      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4" onClick={() => setShowResumeModal(false)}>
          <div className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 shadow-2xl ${darkMode ? "bg-zinc-950 border-zinc-800 text-zinc-100" : "bg-white border-zinc-200 text-zinc-900"}`} onClick={(e) => e.stopPropagation()}>
            <div className={`flex items-start justify-between pb-6 mb-6 border-b ${subtleBorder}`}>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">{t.resume.title}</span>
                <h3 className="text-2xl font-extrabold mt-1">{t.brand.fullName}</h3>
                <p className={`text-sm mt-0.5 ${mutedText}`}>{t.resume.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => window.print()} className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500">
                  <Download className="h-3.5 w-3.5" />
                  {t.resume.downloadBtn}
                </button>
                <button onClick={() => setShowResumeModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-lg border ${darkMode ? "border-zinc-800 bg-zinc-900 text-zinc-400" : "border-zinc-200 bg-zinc-100 text-zinc-600"}`}>
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="space-y-6">
              <div><h4 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-2">{t.resume.summaryTitle}</h4><p className={`text-sm leading-relaxed ${mutedText}`}>{t.resume.summary}</p></div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-3">{t.experience.title}</h4>
                <div className="space-y-4">
                  {t.experience.items.map((exp, idx) => (
                    <div key={idx} className={`rounded-xl border p-4 ${cardBg}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="font-bold text-sm">{exp.role}</span>
                        <span className={`text-xs ${mutedText}`}>{exp.period}</span>
                      </div>
                      <div className="text-xs font-semibold text-indigo-400 mb-2">{exp.company} — {exp.location}</div>
                      <ul className="space-y-1">{exp.points.map((pt, i) => (<li key={i} className={`text-xs leading-relaxed ${mutedText}`}>• {pt}</li>))}</ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
