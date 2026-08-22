"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Clock3, FileText, FolderGit2, Home, Images, UserRound } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { navigationItems } from "@/constants/navigation";

const mobileIcons = {
  "#home": Home,
  "#about": UserRound,
  "#projects": FolderGit2,
  "#experience": Clock3,
  "#gallery": Images,
  "#blog": FileText,
  "#contact": BriefcaseBusiness
};

export function Navigation() {
  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -24, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed left-1/2 top-6 z-40 hidden rounded-full border border-line bg-background/72 px-4 py-2 shadow-[0_18px_60px_hsl(var(--shadow)/.16)] backdrop-blur-xl md:block"
        aria-label="Primary navigation"
      >
        <div className="flex items-center gap-2">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-5 py-2 text-[15px] font-medium text-muted transition duration-[250ms] hover:bg-foreground/10 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </motion.nav>

      <motion.nav
        initial={{ opacity: 0, y: 24, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed bottom-4 left-1/2 z-40 w-[min(calc(100%-24px),420px)] rounded-[28px] border border-line bg-background/78 px-3 py-2 shadow-[0_18px_60px_hsl(var(--shadow)/.18)] backdrop-blur-xl md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between gap-1">
          {navigationItems.map((item) => {
            const Icon = mobileIcons[item.href as keyof typeof mobileIcons];

            return (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex size-10 items-center justify-center rounded-full text-muted transition duration-[250ms] hover:-translate-y-0.5 hover:bg-foreground/10 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label={item.label}
                title={item.label}
              >
                <Icon size={19} />
              </a>
            );
          })}
          <ThemeToggle />
        </div>
      </motion.nav>
    </>
  );
}
