"use client";
/* eslint-disable */
import { Button } from "./ui/button";
import { FileDown, Mail, Github, Linkedin } from "lucide-react";
import Link from "next/link";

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
          I'm currently pursuing an <span className="text-blue-600 dark:text-blue-400">MS in Software Engineering</span> at San José State University (expected May 2027), focusing on <span className="text-blue-600 dark:text-blue-400">Machine Learning</span>. To deepen my hands-on skills, I'm building ML projects such as <span className="text-blue-600 dark:text-blue-400">customer-churn prediction</span> and <span className="text-blue-600 dark:text-blue-400">real-time flight-delay forecasting</span>, exploring model evaluation, lightweight MLOps, and serving patterns.
        </p>
        <p className="text-start  text-muted-foreground lg:px-6">
          For <span className="text-blue-600 dark:text-blue-400">five years at Interactive Brokers</span>, I turned complex financial workflows into dependable, user-friendly services. From launching <span className="text-blue-600 dark:text-blue-400">Open Banking</span> to modernizing <span className="text-blue-600 dark:text-blue-400">deposit handling at scale</span>, my focus was on reliability and business results—less downtime, fewer manual steps, and faster responses for customers and internal teams.
        </p>
        <p className="text-start text-muted-foreground lg:px-6">
          My toolkit spans <span className="text-blue-600 dark:text-blue-400">Java 17, Spring Boot/MVC, REST, Kafka, Redis, Lucene/Elasticsearch, Angular/React</span>, and relational/NoSQL databases, supported by CI/CD and Docker. I've consistently shipped systems that <span className="text-blue-600 dark:text-blue-400">process high-volume financial transactions</span>, lower operational costs, and <span className="text-blue-600 dark:text-blue-400">improve efficiency by 30–90%</span>. I'm seeking a <span className="text-blue-600 dark:text-blue-400">Summer 2026 software engineering internship</span> to apply my enterprise background and current ML studies to build reliable, scalable, and intelligent products.
        </p>
        
        <div className="flex flex-wrap gap-4 mt-4 lg:px-6">
          <Button variant="default" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <a href="/resume.pdf" download className="flex items-center gap-2 text-white">
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>
          </Button>
          
          <Button variant="outline" className="flex items-center gap-2">
            <Link href="#contact" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Contact Me
            </Link>
          </Button>
        </div>
        

      </div>
    </section>
  );
}
