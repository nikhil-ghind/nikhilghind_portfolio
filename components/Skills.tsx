"use client";
import { Badge } from "@/components/ui/badge";

const skillsData = {
  "Languages": ["Java 17", "Python", "TypeScript", "JavaScript", "SQL"],
  "Frameworks & Libraries": ["Spring Boot", "Spring MVC", "React", "Angular", "AngularJS", "FastAPI", "Next.js"],
  "Databases": ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch"],
  "Tools & Platforms": ["Docker", "Kafka", "Git", "CI/CD", "Apache Lucene", "MLflow"],
  "Cloud & Infrastructure": ["AWS", "Vercel", "Linux"],
  "Machine Learning": ["LightGBM", "Scikit-learn", "SHAP", "Pandas", "NumPy"]
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 lg:mt-16">
      <div className="mb-4 lg:px-6">
        <h2 className="text-2xl font-bold tracking-tight">
          Skills
        </h2>
      </div>
      <div className="flex flex-col gap-6 lg:px-6">
        {Object.entries(skillsData).map(([category, skills]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <Badge key={index} variant="secondary" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
