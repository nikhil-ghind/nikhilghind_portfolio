"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MoveRight } from "lucide-react";

const experienceData = {
  company: "Interactive Brokers",
  roles: [
    {
      title: "Software Engineer",
      timeline: "July 2020 — June 2025",
      projects: [
        {
          name: "FHSA Account Integration",
          description: "Built a standalone Spring Boot application to automate FHSA fund allocation, eliminating manual processing, saving 60+ hours/week, reducing errors by 90%, and delivering $75K+ in annual cost savings.\n" +
            "Implemented a scalable FHSA microservice using the Adapter pattern, accelerating integration of new tax-advantaged accounts and ensuring regulatory compliance.\n" +
            "Engineered customer-facing Angular UIs for creating FHSA transfers, replacing operator ticket workflows and eliminating manual handling—cutting transaction time by 90% and reducing manual effort.",
          skills: [
            "Java 17",
            "Spring Boot",
            "Angular",
            "Microservices",
            "Design Patterns",
            "Backend Development",
            "Regulatory Compliance"
          ]
        },
        {
          name: "Open Banking Integration",
          description: "Integrated Plaid's SDK into IBKR's AngularJS app (Payment Initiation, Auth, Identity), implementing secure token exchange and resolving embedded-browser quirks for a smooth Open Banking flow.\n" +
            "Built a Spring Boot–based deposit-processing service for Open Banking across GBP, EUR, PLN, DKK, NOK, and SEK, supporting 500K+ users and enabling HSBC's brokerage partnership with IBKR.\n" +
            "Integrated the services with the company's observability stack (Elasticsearch + Kibana), standardizing structured logs and adding Python-driven dashboards and alerts to improve time-to-detect and reduce MTTR.",
          skills: [
            "Open Banking",
            "Plaid SDK",
            "AngularJS",
            "Python",
            "Elasticsearch",
            "Kibana",
            "API Integration",
            "Backend Development",
            "Software Architecture"
          ]
        },
        {
          name: "Deposit Matching",
          description: "Designed and maintained a Spring-based project composed of small Spring packages, applying Abstract Factory, Factory Method, and Singleton patterns to isolate integrations and configuration; wrote JUnit tests and added a dedicated \"regression\" Spring profile for consistent regression testing.\n" +
            "The project was responsible for processing all deposits across 23 currencies (≈$500M+ daily volume); upgraded the codebase from Java 8 to Java 17, improving performance, security, and maintainability and reducing incorrect or incomplete allocations by 30%.",
          skills: [
            "Java 17",
            "Spring Boot",
            "Design Patterns",
            "JUnit",
            "Microservices",
            "Performance Optimization"
          ]
        },
        {
          name: "Apache Lucene Caching Service",
          description: "Built a refreshing cache with Apache Lucene and Spring Boot that caches about 100,000 deposit requests every 10 minutes, cutting downtime by 90% and increasing throughput. Reworked query structure and cache policy to reduce match latency from 2.8 seconds to 1.4 seconds and trim about 4 hours off service startup.",
          skills: [
            "Java 17",
            "Spring Boot",
            "Apache Lucene",
            "Caching",
            "Performance Optimization"
          ]
        },
        {
          name: "Operator UI Enhancement",
          description: "Enhanced a Spring MVC + AngularJS UI used by 25 global operators, adding multilingual, multi-currency, and account-type support; streamlined workflows.",
          skills: [
            "Spring MVC",
            "AngularJS",
            "Multi-currency Support",
            "Frontend Development",
            "Software Engineering"
          ]
        },
        {
          name: "AI Ops PoC (MCP Chat Orchestrator)",
          description: "Built a PoC MCP-based chat assistant using the client's Anthropic Claude model, integrating tools that expose internal allocation, cancellation, search, and linking endpoints so operators can complete tasks with simple prompts instead of complex screens.",
          skills: [
            "AI Integration",
            "Anthropic Claude",
            "Workflow Automation",
            "MCP",
            "Software Engineering",
            "API Development"
          ]
        }
      ]
    }
  ]
};

export default function ExpCards() {
  return (
    <section id="experience" className="scroll-mt-16 lg:mt-16">
      <div className="mb-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">
          Experience
        </h2>
      </div>
      
      <div className="mb-6 lg:px-6">
        <h3 className="text-xl font-semibold tracking-tight text-primary">
          {experienceData.company}
        </h3>
      </div>

      {experienceData.roles.map((role, roleIndex) => (
        <div key={roleIndex} className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-2 lg:px-6">
            <div className="text-lg font-medium">{role.title}</div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MoveRight className="h-4 w-4" />
              <span className="text-sm">{role.timeline}</span>
            </div>
          </div>

          {role.projects.map((project, projectIndex) => (
            <div key={projectIndex}>
              <Card className="group lg:p-3 mb-3 flex flex-col w-full min-h-fit gap-0 border-transparent hover:border dark:lg:hover:border-t-blue-900 dark:lg:hover:bg-slate-800/50 lg:hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:hover:drop-shadow-lg lg:hover:bg-slate-100/50 lg:hover:border-t-blue-200">
                 <CardContent className="flex flex-col p-3 w-full">
                   <p className="text-primary font-bold">
                     {project.name}
                   </p>
                   <div className="py-2 text-muted-foreground">
                     {project.description.split('\n').filter(point => point.trim() !== '').map((point, i) => (
                       <div key={i} className="flex items-start mb-1.5">
                         <span className="text-primary mr-2 mt-0.5">→</span>
                         <span>{point}</span>
                       </div>
                     ))}
                   </div>
                   <CardFooter className="p-0 flex flex-wrap gap-2">
                     {project.skills.map((skill, index) => (
                       <Badge key={index}>{skill}</Badge>
                     ))}
                   </CardFooter>
                 </CardContent>
               </Card>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
