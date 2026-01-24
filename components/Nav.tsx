"use client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, FileDown } from "lucide-react";
import { ModeToggle } from "./ui/toggle-mode";
import useActiveSection from "@/hooks/useActiveSection";

type NavItem = {
  name: string;
  href: string;
};

export default function Nav() {
  const activeSection = useActiveSection([
    "about",
    "education",
    "skills",
    "experience",
    "projects",
    "contact",
  ]);

  const navItems: NavItem[] = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const getNavItemClasses = (href: string) => {
    const isActive = activeSection === href.substring(1);
    return {
      linkClass: isActive ? "active" : "",
      indicatorClass: `nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all ${
        isActive
          ? "active w-16 bg-foreground h-2"
          : "group-hover:w-16 group-hover:bg-foreground group-hover:h-px"
      }`,
      textClass: `nav-text text-xs font-bold uppercase tracking-widest ${
        isActive
          ? "text-foreground"
          : "text-slate-500 group-hover:text-foreground"
      }`,
    };
  };

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-12 flex flex-col lg:gap-4">
      <div className="flex flex-col gap-4 lg:pr-24 mt-6 lg:mt-0">
        <div className="w-full flex lg:items-center lg:justify-start">
          <div className="relative">
            <Avatar className="w-24 lg:w-36 h-auto border-2 border-primary bg-secondary">
              <AvatarImage src="./nghind_image.jpg" />
              <AvatarFallback className="w-24 h-24 lg:w-36 lg:h-36 rounded-full border-1 border-primary">
                NG
              </AvatarFallback>
            </Avatar>
            <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-green-500/90 text-white hover:bg-green-500 text-xs">
              Open to Internship
            </Badge>
          </div>
        </div>
        <h1 className="text-[42px] font-bold lg:text-start">
          Hi, I&#39;m Nikhil Ghind 👋
        </h1>
        <h2 className="text-xl lg:text-start">
          MS in Software Engineering @ SJSU · Software Engineer 
        </h2>
        <p className="text-lg lg:text-start text-muted-foreground">
          Seeking a Summer 2026 software engineering internship as an SJSU MS student, leveraging senior-level experience in enterprise apps, distributed systems, and AI integration.
        </p>
      </div>
      <nav className="lg:flex hidden">
        <ul className="flex flex-col w-max text-start gap-6 uppercase text-xs font-medium">
          {navItems.map((item: NavItem) => {
            const { linkClass, indicatorClass, textClass } = getNavItemClasses(
              item.href
            );
            return (
              <li key={item.name} className="group">
                <a href={item.href} className={`py-3 ${linkClass}`}>
                  <span className={indicatorClass}></span>
                  <span className={textClass}>{item.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <ul className="flex flex-row gap-6 mt-6 lg:mt-0">
        <a
          href="https://github.com/nikhil-ghind"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <Button variant="outline" className="group-hover:w-auto group-hover:px-4 transition-all duration-200 overflow-hidden">
            <Github className="h-[1.2rem] w-[1.2rem] flex-shrink-0" />
            <span className="max-w-0 group-hover:max-w-xs group-hover:ml-2 transition-all duration-200 overflow-hidden whitespace-nowrap">
              GitHub
            </span>
          </Button>
        </a>
        <a
          href="https://linkedin.com/in/nikhil-ghind"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <Button variant="outline" className="group-hover:w-auto group-hover:px-4 transition-all duration-200 overflow-hidden">
            <Linkedin className="h-[1.2rem] w-[1.2rem] flex-shrink-0" />
            <span className="max-w-0 group-hover:max-w-xs group-hover:ml-2 transition-all duration-200 overflow-hidden whitespace-nowrap">
              LinkedIn
            </span>
          </Button>
        </a>
        <div className="group">
          <ModeToggle />
        </div>
      </ul>
    </header>
  );
}
