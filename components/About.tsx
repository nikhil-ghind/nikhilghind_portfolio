"use client";
import { Button } from "./ui/button";
import { FileDown } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 ">
      <div className="mb-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">
          About
        </h2>
      </div>
      <div className="flex flex-col gap-4">
        <p className="text-start text-muted-foreground lg:px-6">
          I&#39;m pursuing an <span className="text-blue-600 dark:text-blue-400">MS in Software Engineering</span> at San José State University, focusing on Machine Learning. With <span className="text-blue-600 dark:text-blue-400">five years at Interactive Brokers</span> building enterprise systems that process $500M+ daily, I bring hands-on experience in distributed systems, API development, and AI integration.
        </p>
        <p className="text-start text-muted-foreground lg:px-6">
          Seeking a <span className="text-blue-600 dark:text-blue-400">Summer 2026 software engineering internship</span> to apply my enterprise background and ML studies to build reliable, scalable products.
        </p>
        
        <div className="flex flex-wrap gap-4 mt-4 lg:px-6">
          <Button variant="default" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <a href="/resume.pdf" download className="flex items-center gap-2 text-white">
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>
        

      </div>
    </section>
  );
}
