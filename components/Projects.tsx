"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MoveUpRight } from "lucide-react";

const jobProjects = [
  {
    imagePath: "/ml-project1.png",
    title: "Customer Churn Prediction",
    description:
      "Predicted customer churn using tabular usage data, improving ROC-AUC from 0.74 to 0.87 with LightGBM, catching +22% more likely churners. Built a Streamlit app for CSV upload and SHAP explanations.",
    skills: [
      "Python",
      "Machine Learning",
      "LightGBM",
      "Streamlit",
      "SHAP",
      "Data Analysis",
      "Software Engineering",
    ],
    link: "#",
  },
  {
    imagePath: "/ml-project2.png",
    title: "Real-Time Flight Delay Prediction",
    description:
      "Developed ML system to forecast flight delays using U.S. flight records and hourly weather data. Achieved PR-AUC 0.42 and RMSE 11.8 min. Deployed model with FastAPI, Docker, and monitoring, handling 50 req/s with p95 < 60ms latency.",
    skills: [
      "Python",
      "FastAPI",
      "Docker",
      "MLflow",
      "Evidently",
      "Prefect",
      "ML Deployment",
      "Software Engineering",
      "Backend Development",
    ],
    link: "#",
  },
  /* Other projects commented out as they're not relevant to current portfolio */
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 lg:mt-16">
      <div className="mb-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">
          Projects
        </h2>
      </div>
      <>
        {jobProjects.map((project, index) => (
          <div key={index}>
            <Card className="group lg:p-6 mb-4 flex flex-col w-full min-h-fit gap-0 border-transparent hover:border dark:lg:hover:border-t-blue-900 dark:lg:hover:bg-slate-800/50 lg:hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:hover:drop-shadow-lg lg:hover:bg-slate-100/50 lg:hover:border-t-blue-200">
              <CardContent className="flex flex-col p-4 w-full">
                <p className="text-primary font-bold">
                  {project.title}
                </p>
                <CardDescription className="py-3 text-muted-foreground">
                  {project.description}
                </CardDescription>
                <CardFooter className="p-0 flex flex-wrap gap-2">
                  {project.skills.map((skill, index) => (
                    <Badge key={index}>{skill}</Badge>
                  ))}
                </CardFooter>
              </CardContent>
            </Card>
          </div>
        ))}
      </>
    </section>
  );
}
