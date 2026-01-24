"use client";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const educationData = [
  {
    institution: "San Jose State University",
    degree: "Master of Science in Software Engineering",
    timeline: "Aug 2025 — May 2027 (Expected)",
    location: "San Jose, CA",
    focus: "Machine Learning"
  },
  {
    institution: "University of Mumbai",
    degree: "Bachelor of Engineering in Computer Engineering",
    timeline: "Aug 2016 — May 2020",
    location: "Mumbai, India",
    focus: ""
  }
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-16 lg:mt-16">
      <div className="mb-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">
          Education
        </h2>
      </div>
      <div className="flex flex-col gap-4">
        {educationData.map((edu, index) => (
          <Card key={index} className="group lg:p-4 flex flex-col w-full min-h-fit gap-0 border-transparent hover:border dark:lg:hover:border-t-blue-900 dark:lg:hover:bg-slate-800/50 lg:hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:hover:drop-shadow-lg lg:hover:bg-slate-100/50 lg:hover:border-t-blue-200">
            <CardContent className="flex flex-col p-4 w-full">
              <div className="flex items-start gap-3">
                <GraduationCap className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-primary font-bold">{edu.institution}</p>
                  <p className="text-foreground font-medium">{edu.degree}</p>
                  {edu.focus && (
                    <p className="text-muted-foreground text-sm">Focus: {edu.focus}</p>
                  )}
                  <div className="flex flex-col sm:flex-row sm:justify-between mt-2 text-sm text-muted-foreground">
                    <span>{edu.timeline}</span>
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
