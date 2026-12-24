import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Python } from "@/components/ui/svgs/python";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Tharusha Perera",
  initials: "TP",
  url: "https://tharusha-perera-portfolio.vercel.app",
  description:
    "Product Engineer who takes web and mobile apps from idea to launch, and looks after them once live. Full-stack with Next.js, React Native and TypeScript.",
  summary:
    "I like owning a product all the way through: working out what to build, designing the data and APIs behind it, and shipping it on [web and mobile](/#projects). At Upview Technologies I work full-stack, from the screens people use to the backend and payments behind them. Before that, I was the lead developer on my team at Cloud99X while still an intern. I hold a [BEng (Hons) in Software Engineering](/#education) from the University of Westminster, and I build with AI tools every day. Here's [how I work](/how-i-work).",
  avatarUrl: "/avatars/profile-pic-4.jpg",
  skills: [
    { name: "React Native", icon: ReactLight },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Tailwind CSS", icon: Icons.tailwindcss },
    { name: "Framer Motion", icon: Icons.framermotion },
    { name: "NestJS", logo: "/skills/nestjs.svg" },
    { name: "Expo", logo: "/skills/expo.svg", invertInDark: true },
    { name: "Supabase", logo: "/skills/supabase.svg" },
    { name: "Firebase", logo: "/skills/firebase.svg" },
    { name: "MongoDB", logo: "/skills/mongodb.svg" },
    { name: "Stripe", logo: "/skills/stripe.svg" },
    { name: "GCP", logo: "/skills/google-cloud.svg" },
    { name: "Swift", logo: "/skills/swift.svg" },
    { name: "Kotlin", logo: "/skills/kotlin.svg" },
    { name: "Java", icon: Java },
    { name: "Python", icon: Python },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "tharushaperera088@gmail.com",
    calUrl: "https://cal.com/tharusha-perera/30min",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/TharushaRehan",
        icon: Icons.github,
        navbar: true,
      },
      npm: {
        name: "npm",
        url: "https://www.npmjs.com/~tharusha_perera",
        icon: Icons.npm,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/tharusha-perera/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:tharushaperera088@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Upview Technologies",
      logoUrl: "/companies/upview.png",
      positions: [
        {
          title: "Software Engineer - Full Stack",
          start: "November 2025",
          end: "Present",
          description:
            "Full-stack mobile and web development across frontend, backend and API integration with React Native, Next.js, TypeScript, Supabase, Razorpay, Stripe and GCP. Collaborate with cross-functional teams to deliver high-quality features and seamless integrations, taking ownership of projects end to end.",
        },
        {
          title: "Associate Software Engineer - Full Stack",
          start: "March 2025",
          end: "October 2025",
          description:
            "Built features across mobile and web apps with React Native, Next.js and TypeScript, working on frontend, backend and API integrations alongside cross-functional teams.",
        },
      ],
    },
    {
      company: "Cloud99X",
      logoUrl: "/companies/cloud99x.png",
      positions: [
        {
          title: "Software Engineer - Intern",
          start: "July 2023",
          end: "July 2024",
          description:
            "Lead developer on the team, building mobile and web applications with advanced functionality using React Native, React.js, TypeScript, Firebase, NestJS and GCP. Delivered intuitive user interfaces, robust backend services and seamless integrations that met user requirements and business objectives.",
        },
      ],
    },
  ],
  education: [
    {
      school: "University of Westminster",
      href: "https://www.westminster.ac.uk",
      degree: "BEng (Hons) in Software Engineering",
      logoUrl: "/education/westminster.png",
      invertInDark: true,
      start: "September 2021",
      end: "September 2025",
    },
    {
      school: "ICBT Campus",
      href: "https://icbt.lk",
      degree: "Diploma in English",
      logoUrl: "/education/icbt.png",
      start: "July 2021",
      end: "July 2021",
    },
  ],
  openSource: {
    intro: "Tools I build and share on npm, free for anyone to use.",
    // newest first; the home page names the first one
    packages: [
      {
        name: "pdpa-audit-lk",
        description:
          "An agent skill that checks a software product against Sri Lanka's Personal Data Protection Act and reports the gaps.",
        points: [
          "Maps personal data from collection to deletion",
          "Backs every finding with a section of the Act and its evidence",
          "Writes the results up as a PDF report",
          "Works with Claude Code and Codex",
        ],
        install: "npx pdpa-audit-lk init",
        npm: "https://www.npmjs.com/package/pdpa-audit-lk",
        source: "https://github.com/TharushaRehan/pdpa-audit-lk-",
      },
    ],
  },
  howIWork: {
    intro:
      "AI tools are part of how I build every day. They take on the typing, so more of my time goes into deciding what to build and checking that it's right.",
    // the SDLC, in order
    steps: [
      {
        phase: "Plan",
        figure: "cuts",
        title: "Scope it small",
        description:
          "Work starts as an issue with clear acceptance criteria, cut small enough to build and review in one go.",
        points: [
          "The acceptance criteria are written before any code.",
          "If one can't be met, I say so instead of quietly skipping it.",
        ],
        ai: "Claude helps me draft and split the issues. I decide what goes in them.",
      },
      {
        phase: "Design",
        figure: "layers",
        title: "Agree on the shape first",
        description:
          "I settle the data model, the API contract and who can access what before building screens on top of them.",
        points: [
          "Web, mobile and backend share one set of types and validation schemas.",
          "Colours, type and components come from one design system, in light and dark.",
        ],
        ai: "Decisions and the reasons behind them live in the repo, where Claude Code reads them before it writes anything.",
      },
      {
        phase: "Build",
        figure: "printer",
        title: "Build with AI",
        description:
          "I build with Claude Code. Each repo carries its own guide to the architecture, conventions and commands, so the code it writes fits the codebase.",
        points: [
          "Lint rules hold the boundaries between apps, whoever wrote the code.",
          "Secrets stay out of the repo, and every new variable is documented.",
        ],
        ai: "Claude Code works on one issue at a time, and checks the docs for the installed version instead of relying on memory.",
      },
      {
        phase: "Test",
        figure: "rig",
        title: "Prove it works",
        description:
          "New endpoints get end-to-end tests for the normal path, bad input and access that should be refused.",
        points: [
          "Browser and accessibility tests run against the built site.",
          "Tests check that one customer can never reach another's data.",
        ],
        ai: "Claude Code writes tests along with the feature, and runs the full set before it calls anything finished.",
      },
      {
        phase: "Review",
        figure: "loupe",
        title: "Check everything",
        description:
          "Nothing counts as done until types, lint and tests pass. I review the changes myself, and nothing is committed until I say so.",
        points: [
          "CI runs the same checks again on every pull request.",
          "Screens are checked in both light and dark mode.",
        ],
        ai: "Claude Code leaves its changes uncommitted with a summary. What goes in is my call.",
      },
      {
        phase: "Release",
        figure: "barge",
        title: "Ship it",
        description:
          "Each feature goes out on its own branch, linked to the issue it solves, so every change is easy to trace.",
        points: [
          "Features come together on a development branch before they go to main.",
          "Mobile apps have separate development, preview and production builds.",
        ],
        ai: "Claude Code doesn't commit, push or merge unless I ask it to.",
      },
      {
        phase: "Maintain",
        figure: "loop",
        title: "Keep it healthy",
        description:
          "Shipping isn't the end. Bugs and follow-ups become issues too, and go through the same steps as a new feature.",
        points: [
          "Database changes go through migrations, each logged with a date.",
          "The repo's guides are kept up to date as the code changes.",
        ],
        ai: "When something catches us out, it goes into the repo's guide, so Claude Code doesn't trip on it twice.",
      },
    ],
  },
  projects: [
    {
      title: "Nym",
      href: "https://nym-chat.vercel.app",
      dates: "",
      active: true,
      description:
        "A private, real-time chat app with self-destructing rooms. Create a room, share the link and chat with anonymous identities; rooms expire after 10 minutes or can be destroyed instantly.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Elysia",
        "Upstash Redis",
        "Upstash Realtime",
        "React Query",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://nym-chat.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/TharushaRehan/realtime-chat",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/nym.jpg",
      video: "",
    },
    {
      title: "AI Image SaaS Platform",
      href: "https://image-platform-one.vercel.app/",
      dates: "",
      active: true,
      description:
        "A cloud-based image editing SaaS with AI generative fill, background removal, recolor and restoration, plus a payments and credits system.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Clerk",
        "MongoDB",
        "Stripe",
      ],
      links: [
        {
          type: "Website",
          href: "https://image-platform-one.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/TharushaRehan/image-platform",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/ai-image-saas.png",
      video: "",
    },
    {
      title: "Pagewise",
      href: "https://app-pagewise.vercel.app",
      dates: "",
      active: true,
      description:
        "A Notion-style workspace for notes and docs with block-based editing, a realtime database, image uploads and file management, plus sign-in with Clerk.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Clerk",
        "Convex",
        "Edgestore",
      ],
      links: [
        {
          type: "Website",
          href: "https://tharusha-perera-notion-clone.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/TharushaRehan/notion-clone",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/notion-clone.png",
      video: "",
    },
    {
      title: "Shiny UI",
      href: "https://shinyui.vercel.app",
      dates: "",
      active: true,
      description:
        "A modern UI library for React developers with responsive, customizable, interactive components and dark mode.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "MDX",
      ],
      links: [
        {
          type: "Website",
          href: "https://shinyui.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/TharushaRehan/shinyui",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/shinyui.png",
      video: "",
    },
    {
      title: "SaaS Landing Page - Light Theme",
      href: "https://saas-website-light.vercel.app/",
      dates: "",
      active: true,
      description:
        "A sleek, modern landing page for a SaaS product, built from a Framer UI design.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      links: [
        {
          type: "Website",
          href: "https://saas-website-light.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/TharushaRehan/saas-website-light",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/saas-landing-page-light.jpg",
      video: "",
    },
    {
      title: "Apple's Weather App",
      href: "https://github.com/TharushaRehan/ios-weather-app",
      dates: "",
      active: true,
      description:
        "A SwiftUI app inspired by Apple's Weather with real-time, location-based updates, forecasts and unit settings.",
      technologies: ["Swift", "SwiftUI", "OpenWeatherMap API"],
      links: [
        {
          type: "Source",
          href: "https://github.com/TharushaRehan/ios-weather-app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
