import { Code2, Database, GitBranch, Palette, Terminal, Wrench } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

const SkillsSection = () => {
  const skills = [
    { name: "Python", level: 90, icon: Code2 },
    { name: "JavaScript/TypeScript", level: 85, icon: Code2 },
    { name: "React", level: 88, icon: Code2 },
    { name: "Vite.js", level: 82, icon: Code2 },
    { name: "Framer Motion", level: 78, icon: Code2 },
    { name: "Node.js", level: 82, icon: Terminal },
    { name: "Flask", level: 85, icon: Terminal },
    { name: "Supabase", level: 80, icon: Database },
    { name: "SQL/PostgreSQL", level: 80, icon: Database },
    { name: "NLP", level: 88, icon: Wrench },
    { name: "Data Visualization", level: 83, icon: Palette },
    { name: "Git & GitHub", level: 85, icon: GitBranch },
    { name: "REST APIs", level: 87, icon: Wrench },
  ];

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="min-h-screen py-20 px-4 bg-gradient-to-br from-background via-secondary/10 to-background"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-dynapuff font-bold text-foreground mb-4">Skills & Technologies</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-dynapuff font-semibold text-foreground">{skill.name}</h3>
                </div>
                <Progress value={skill.level} className="h-3" />
                <p className="text-sm text-muted-foreground mt-2 text-right">{skill.level}%</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default SkillsSection;
