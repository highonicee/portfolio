import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import ParallaxBackground from "@/components/ParallaxBackground";
import projectsBg from "@/assets/scenery.png";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "FocusFlow",
      description: "A minimalist focus and productivity web app designed to help users stay mindful and organized. It offers a calm interface, ambient sounds, and goal tracking to promote deep work and balance.",
      tags: ["React", "Productivity", "Web App"],
      link: "https://focusflow-rust.vercel.app/",
      github: "https://github.com/highonicee/focusflow",
    },
    {
      title: "Open Materials Explorer",
      description: "Interactive web app to explore, visualize, and analyze materials science data with 3D crystal structures and AI-powered tools.",
      tags: ["React", "3D", "AI", "Materials Science"],
      link: "https://open-materials-explorer-vlc7.vercel.app/",
      github: "https://github.com/highonicee/open-materials-explorer",
    },
    {
      title: "Smart Research Summarizer",
      description: "AI-powered tool that condenses lengthy research papers into clear summaries with interactive visualizations like word frequency charts and compression efficiency gauges.",
      tags: ["Python", "AI", "Streamlit"],
      link: "https://smart-researcher.streamlit.app/",
      github: "https://github.com/highonicee/smart-research-summarizer",
    },
    {
      title: "Mind Garden",
      description: "An interactive emotional wellness web app that visualizes emotions as a growing garden. Each emotion blooms into a unique flower, turning feelings into a peaceful visual experience.",
      tags: ["React", "Wellness", "Interactive"],
      link: "https://mind-garden-nine.vercel.app/",
      github: "https://github.com/highonicee/mind-garden",
    },
  ];

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden min-h-screen py-20 px-4 bg-bakery-warm"
    >
      <ParallaxBackground image={projectsBg} />
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-dynapuff font-bold text-foreground mb-4">Projects</h2>
          <p className="text-xl text-muted-foreground">
            A collection of things I've built — mixing tech, creativity, and purpose.
          </p>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6"
        >
          {projects.map((project, index) => (
            <motion.article key={index} variants={cardVariants}>
              <Card
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 backdrop-blur-md bg-card/80 border-border"
              >
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="bg-bakery-cream">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      Live Demo →
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
                    >
                      GitHub →
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ProjectsSection;
