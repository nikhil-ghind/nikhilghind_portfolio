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
    imagePath: "/orbit.png",
    title: "Orbit - Productivity App",
    description:
      "Cross-platform mobile productivity app with offline-first sync. Features task management, habit tracking, custom lists, and rich notes. Built with React Native frontend and FastAPI backend with PostgreSQL.",
    skills: [
      "React Native",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "SQLite",
      "Mobile Development",
    ],
    link: "https://github.com/nikhil-ghind/orbit",
  },
  {
    imagePath: "/flashtutor.png",
    title: "AI FlashTutor",
    description:
      "AI-powered flashcard generator that turns PDF study materials into Q&A flashcards. Features LLM-powered card generation, speech-to-text, and text-to-speech capabilities using Cloudflare Workers AI.",
    skills: [
      "TypeScript",
      "React",
      "Cloudflare Workers",
      "AI/LLM",
      "Vite",
      "Serverless",
    ],
    link: "https://github.com/nikhil-ghind/cf_ai_flashtutor",
  },
  {
    imagePath: "/seat-detection.png",
    title: "Vehicle Seat Detection",
    description:
      "Multi-model object detection pipeline for in-cabin seat occupancy detection using the SVIRO dataset. Compared YOLOv8, YOLOX, Faster R-CNN, RetinaNet, and EfficientDet, achieving 55.70% mAP@50 with Faster R-CNN.",
    skills: [
      "Python",
      "Computer Vision",
      "YOLOv8",
      "Faster R-CNN",
      "Object Detection",
      "Deep Learning",
    ],
    link: "https://github.com/nikhil-ghind/cmpe255_seat_detection",
  },
  {
    imagePath: "/nidana.png",
    title: "Nidana - Genetic Disorder Detection",
    description:
      "AI-powered diagnostic portal for early detection of genetic diseases through facial feature analysis. Uses a 12-layer neural network with Keras for classification, featuring live camera capture and automated email reporting.",
    skills: [
      "Python",
      "Keras",
      "Machine Learning",
      "PHP",
      "JavaScript",
      "Healthcare AI",
    ],
    link: "https://github.com/nikhil-ghind/Nidana",
  },
  {
    imagePath: "/screen-sharing.png",
    title: "Go Screen Sharing",
    description:
      "Zero-persistence, WebRTC-based screen sharing application with ephemeral room connections. Supports 1080p at 30fps with Go backend and React frontend.",
    skills: [
      "Go",
      "TypeScript",
      "React",
      "WebRTC",
      "WebSocket",
      "Docker",
    ],
    link: "https://github.com/nikhil-ghind/go-screen-sharing",
  },
  {
    imagePath: "/crypto-prediction.png",
    title: "Crypto Price Prediction",
    description:
      "Ensemble ML system for cryptocurrency price prediction using 6 base models (Random Forest, XGBoost, etc.) with 31+ technical indicators. Features purged K-fold validation and backtesting framework.",
    skills: [
      "Python",
      "Machine Learning",
      "XGBoost",
      "Random Forest",
      "Data Science",
      "Trading",
    ],
    link: "https://github.com/nikhil-ghind/252-group-presentation",
  },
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
    ],
    link: "",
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
    ],
    link: "",
  },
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
        {jobProjects.map((project, index) => {
          const CardWrapper = project.link ? (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card className="group lg:p-6 mb-4 flex flex-col w-full min-h-fit gap-0 border-transparent hover:border dark:lg:hover:border-t-blue-900 dark:lg:hover:bg-slate-800/50 lg:hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:hover:drop-shadow-lg lg:hover:bg-slate-100/50 lg:hover:border-t-blue-200 cursor-pointer">
                <CardContent className="flex flex-col p-4 w-full">
                  <div className="flex items-center gap-2">
                    <p className="text-primary font-bold">
                      {project.title}
                    </p>
                    <MoveUpRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <CardDescription className="py-3 text-muted-foreground">
                    {project.description}
                  </CardDescription>
                  <CardFooter className="p-0 flex flex-wrap gap-2">
                    {project.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex}>{skill}</Badge>
                    ))}
                  </CardFooter>
                </CardContent>
              </Card>
            </a>
          ) : (
            <div key={index}>
              <Card className="group lg:p-6 mb-4 flex flex-col w-full min-h-fit gap-0 border-transparent hover:border dark:lg:hover:border-t-blue-900 dark:lg:hover:bg-slate-800/50 lg:hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:hover:drop-shadow-lg lg:hover:bg-slate-100/50 lg:hover:border-t-blue-200">
                <CardContent className="flex flex-col p-4 w-full">
                  <div className="flex items-center gap-2">
                    <p className="text-primary font-bold">
                      {project.title}
                    </p>
                  </div>
                  <CardDescription className="py-3 text-muted-foreground">
                    {project.description}
                  </CardDescription>
                  <CardFooter className="p-0 flex flex-wrap gap-2">
                    {project.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex}>{skill}</Badge>
                    ))}
                  </CardFooter>
                </CardContent>
              </Card>
            </div>
          );
          return CardWrapper;
        })}
      </>
    </section>
  );
}
