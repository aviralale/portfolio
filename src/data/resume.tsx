import { Icons } from "@/components/icons";
import { HomeIcon, Instagram, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Aviral Ale",
  initials: "AA",
  url: "https://abiralale.com.np",
  location: "Kathmandu, Nepal",
  locationLink: "https://www.google.com/maps/place/kathmandu",
  description:
    "React and Django developer in Kathmandu, Nepal. I build and deploy production web applications, lead Ctrl Bits, and teach practical software development.",
  summary:
    "I'm a full-stack developer and Python/Django instructor in Kathmandu. I build and deploy production applications with React, Next.js, Django, and REST APIs, from the user interface through databases and Linux deployment. As founder and CEO of [Ctrl Bits](https://ctrlbits.com), I lead a team, review code, and mentor junior developers. I also teach project-based software development in English and Nepali. My work spans e-commerce, education, hospitality, and nonprofit organizations.",
  avatarUrl: "/pfp.jpeg",
  skillGroups: [
    {
      category: "Frontend",
      skills: ["React", "React Native", "Next.js", "JavaScript", "HTML5", "CSS3", "Responsive design", "Accessibility", "Performance optimization", "SEO"],
    },
    {
      category: "Backend & APIs",
      skills: ["Python", "Django", "Django REST Framework", "REST API design", "Authentication & authorization", "Frontend-to-backend integration"],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "MariaDB", "SQLite", "SQL"],
    },
    {
      category: "Tools & DevOps",
      skills: ["Git & GitHub", "Docker", "Linux (Ubuntu)", "Nginx", "cPanel", "VS Code", "Postman"],
    },
    {
      category: "Practices",
      skills: ["Object-oriented programming", "Software architecture", "Debugging & testing", "Technical documentation", "Agile development", "Code review", "Mentoring"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "https://fr.abiralale.com.np", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "aviralale@gmail.com",
    tel: "+977-9862478661",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/aviralale",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/aviralale",
        icon: Icons.linkedin,

        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://instagram.com/aviralale",
        icon: Instagram,

        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:aviralale@gmail.com",
        icon: Icons.email,

        navbar: true,
      },
    },
  },

  experience: [
        {
      company: "SkillSpark",
      href: "https://www.skillspark.com.np/",
      role: "Part-Time Instructor",
      start: "Jul 2026",
      end: "Present",
    },
    {
      company: "Kreösum.",
      href: "https://instagram.com/kreosum",
      role: "Founder",
      start: "May 2026",
      end: "Present",
    },
    {
      company: "Ctrl Bits",
      href: "https://ctrlbits.com",
      role: "Founder & CEO",
      start: "Apr 2025",
      end: "Present",
    },
    {
      company: "Apollo International College",
      href: "#",
      role: "Digital Marketing Executive",
      start: "Jun 2026",
      end: "Dec 2026",
    },
      {
      company: "Share Sanskar",
      href: "https://instagram.com/sharesanskar",
      role: "Graphics Designer & Web Developer",
      start: "Nov 2025",
      end: "Feb 2026",
    },
    {
      company: "Digically / Firststep Overseas",
      href: "https://digically.in",
      role: "Full-stack Web Developer",
      start: "Jul 2025",
      end: "Nov 2025",
    },
    {
      company: "Sabitri Foundation",
      href: "https://sabitrifoundation.org",
      role: "Full-stack Web Developer",
      start: "Apr 2025",
      end: "Jun 2025",
    },
    {
      company: "Gglamorous",
      href: "https://gglamorous.com",
      role: "Full-stack Web Developer",
      start: "Aug 2024",
      end: "Dec 2024",
    },
    {
      company: "Karnali Yaks Restaurant & Bar",
      href: "https://karnaliyaksrestaurant.com",
      role: "Full-stack Web Developer",
      start: "Dec 2023",
      end: "Mar 2024",
    },
  ],

  education: [
    {
      school: "Himalaya College of Engineering",
      href: "https://hcoe.edu.np",
      degree:
        "Bachelors in Science, Computer Science and Information Technology(BSc. CSIT)",
      start: "2023",
      end: "Present",
    },
    {
      school: "Shree Mahendra Secondary School",
      href: "#",
      degree: "S.E.E & +2 - Civil Sub-Engineering",
      start: "2019",
      end: "2022",
    },
    {
      school: "Shree Mountain E.M.B School",
      href: "#",
      degree: "Basic Level Examination(B.L.E)",
      start: "2014",
      end: "2019",
    },
    {
      school: "Cambridge Public School",
      href: "#",
      degree: "Grade 1, Grade 2",
      start: "2013",
      end: "2014",
    },
  ],
  certifications: [
    "Front End Development Libraries — freeCodeCamp",
    "JavaScript Algorithms and Data Structures — freeCodeCamp",
    "Responsive Web Design — freeCodeCamp",
    "HTML5, Python, Django and Flask Framework Full-Stack — Horizon Tech",
    "Toggl Hire Skill Test Certificate — Toggl Hire",
  ],
  projects: [
    {
      title: "Mocksha",
      href: "#",
      dates: "",
      active: true,
      description:
        "An AI mock interview platform with competency-based workflows, speech recognition, spoken questions, and LLM-assisted evaluation.",
      technologies: ["Next.js", "Python", "Django", "Faster-Whisper", "Piper", "LLM APIs"],
      links: [
        { type: "Source", href: "https://github.com/aviralale/mocksha", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "",
    },
    {
      title: "RamroCSIT",
      href: "https://ramrocsit.com",
      dates: "",
      active: true,
      description:
        "A CSIT study platform with semester-wise notes, past papers, solved answers, syllabus, and timed mock tests, backed by APIs for exams, questions, and student performance.",
      technologies: ["Exam preparation", "Study resources", "Question bank", "Mock tests"],
      links: [
        { type: "Website", href: "https://ramrocsit.com", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/project-screenshots/ramrocsit.jpg",
      video: "",
    },
    {
      title: "Kofora.com",
      href: "https://kofora.com",
      dates: "",
      active: true,
      description:
        "A responsive socks and caps storefront with browsing by style, sock height, and best sellers, plus size guides, returns, and order tracking.",
      technologies: ["Next.js", "E-commerce", "Responsive design"],
      links: [
        { type: "Website", href: "https://kofora.com", icon: <Icons.globe className="size-3" /> },
      ],
      image: "/project-screenshots/kofora.jpg",
      video: "",
    },
    {
      title: "Ctrl Bits Tutoring",
      href: "https://ctrlbits.com.np",
      dates: "",
      active: true,
      description:
        "A website for an IT tutoring company, with a responsive Next.js frontend and Django content management.",
      technologies: ["Next.js", "Django"],
      links: [
        { type: "Website", href: "https://ctrlbits.com.np", icon: <Icons.globe className="size-3" /> },
      ],
      image: "",
      video: "",
    },
    {
      title: "BitsLab",
      href: "https://lab.ctrlbits.com",
      dates: "",
      active: true,
      description:
        "An online utilities platform with free tools for everyday productivity tasks.",
      technologies: ["Web platform", "Online utilities"],
      links: [
        { type: "Website", href: "https://lab.ctrlbits.com", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/aviralale/bitslab", icon: <Icons.github className="size-3" /> },
      ],
      image: "/project-screenshots/bitslab.jpg",
      video: "",
    },
    {
      title: "Karnali Yaks Restaurant & Bar",
      href: "https://kyrab.abiralale.com.np",
      dates: "Jan 2025 - Feb 2025",
      active: true,
      description:
        "Full-stack site for an Asian–Mexican restaurant in Spain. Menu, reservations, the whole thing.",
      technologies: [
        "React.js",
        "Typescript",
        "MySQL",
        "Django",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://kyrab.abiralale.com.np",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/aviralale/karnali-yaks-restaurant-and-bar",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/project-screenshots/karnali-yaks.jpg",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "KathCode",
      dates: "July 2024",
      location: "Balkumari, Lalitpur",
      description:
        "A tourism platform to keep track of tourists and where they actually go.",
      links: [],
    },

    {
      title: "TechTrix",
      dates: "September 18th - 19th, 2023",
      location: "Shantinagar, Kathmandu",
      description:
        "A patient-referral platform — book doctor appointments online or offline, plus emergency pandemic alerts.",
      icon: "public",
      links: [],
    },
    {
      title: "HExGenius",
      dates: "July 19th - 21th, 2023",
      location: "Chyasal, Lalitpur",
      description:
        "Live tracking for trash trucks — schedules and routes based on where you actually live.",
      links: [],
    },
  ],
} as const;
