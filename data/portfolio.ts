import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import type { Project, SocialLink, TimelineItem } from "@/types/portfolio";

export const stats = [
  { label: "Years Learning", value: "3+" },
  { label: "Projects", value: "24" },
  { label: "Clients", value: "08" },
  { label: "Coffee", value: "∞" }
];

export const projects: Project[] = [
  {
    title: "AI Workflow Studio",
    category: "AI Automation",
    description: "Dashboard untuk merancang automation berbasis LLM, API, dan data internal.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    tech: ["Next.js", "OpenAI", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    size: "large"
  },
  {
    title: "Campus Finance App",
    category: "Full-stack",
    description: "Aplikasi pencatatan transaksi mahasiswa dengan role-based access.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
    tech: ["Laravel", "MySQL", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
    size: "wide"
  },
  {
    title: "Content OS",
    category: "Creator Tools",
    description: "Sistem editorial untuk ide konten, skrip, kalender, dan analytics.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop",
    tech: ["React", "Notion API", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
    size: "tall"
  },
  
  {
    title: "Smart Attendance",
    category: "Computer Vision",
    description: "Prototype absensi cerdas dengan face recognition dan laporan real-time.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    tech: ["Python", "TensorFlow", "FastAPI"],
    liveUrl: "#",
    githubUrl: "#",
    size: "small"
  }
];

export const skills = [
  "Java",
  "Spring Boot",
  "Laravel",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Python",
  "TensorFlow",
  "MySQL",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Prompt Engineering"
];

export const timeline: TimelineItem[] = [
  {
    year: "2024",
    title: "Software Engineering Foundation",
    label: "Education",
    description: "Memperkuat dasar algoritma, web development, database, dan struktur aplikasi."
  },
  {
    year: "2025",
    title: "Freelance Digital Products",
    label: "Freelance",
    description: "Membangun website, dashboard, dan automation kecil untuk kebutuhan bisnis."
  },
  {
    year: "2026",
    title: "AI Engineering Focus",
    label: "Experience",
    description: "Menggabungkan software engineering dengan AI workflow, LLM, dan automation."
  }
];

export const gallery = [
  {
    src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=900&auto=format&fit=crop",
    caption: "Interface experiments"
  },
  {
    src: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=900&auto=format&fit=crop",
    caption: "AI research notes"
  },
  {
    src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=900&auto=format&fit=crop",
    caption: "Code and craft"
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=900&auto=format&fit=crop",
    caption: "Quiet thinking space"
  }
];

export const testimonials = [
  {
    quote:
      "Hezka punya cara kerja yang rapi, cepat memahami konteks, dan memperhatikan detail kecil yang biasanya terlewat.",
    name: "Aulia Rahman",
    role: "Founder, Studio Digital"
  },
  {
    quote:
      "Hasilnya bukan cuma jalan, tapi terasa dipikirkan. Komunikasinya jelas dari awal sampai selesai.",
    name: "Nadya Putri",
    role: "Product Owner"
  }
];

export const posts = [
  {
    title: "Membangun AI Automation yang Tetap Human",
    date: "12 Jun 2026",
    image: "https://images.unsplash.com/photo-1675557009875-436f71457475?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Catatan Belajar Next.js App Router",
    date: "02 Mei 2026",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Kenapa Detail UI Membuat Produk Terasa Mahal",
    date: "18 Apr 2026",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop"
  }
];

export const socials: SocialLink[] = [
  { label: "Github", href: "https://github.com/", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: Linkedin },
  { label: "Instagram", href: "https://instagram.com/", icon: Instagram },
  { label: "Email", href: "mailto:hello@hezka.dev", icon: Mail }
];
