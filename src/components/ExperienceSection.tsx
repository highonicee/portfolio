import chalkboard from "@/assets/chalkboard.jpeg";
import drdoLogo from "@/assets/nss-logo.png";
import nssLogo from "@/assets/drdo-logo.png";
import { Briefcase, Award } from "lucide-react";
import { motion } from "framer-motion";
import ParallaxBackground from "@/components/ParallaxBackground";

const ExperienceSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      id="experience"
      className="min-h-screen py-20 px-4 relative overflow-hidden"
    >
      <ParallaxBackground image={chalkboard} overlayClassName="bg-background/85 backdrop-blur-sm" />
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-dynapuff font-bold text-foreground mb-4">
            Experience
          </h2>
          <p className="text-xl text-muted-foreground">
            My professional journey and contributions
          </p>
        </div>

        <div className="space-y-8">
          {/* DRDO Experience */}
          <div className="group backdrop-blur-md bg-card/60 p-8 rounded-2xl border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <img
                  src={drdoLogo}
                  alt="DRDO Logo"
                  className="w-24 h-24 object-contain"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-3">
                  <Briefcase className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-dynapuff font-bold text-foreground">
                      Software Engineering Intern - AI & Data Systems
                    </h3>
                    <p className="text-lg text-primary font-semibold">
                      Solid State Physics Laboratory (SSPL), DRDO
                    </p>
                    <p className="text-muted-foreground">
                      New Delhi, India • May 2025 – Jul 2025
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-muted-foreground ml-9">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Developed NLP pipelines processing 500+ research papers,
                      improving retrieval performance by 35%
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Built Python modules with Transformers & Pandas; integrated
                      CI/CD and automated testing
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Designed RESTful APIs and microservices serving 100+ users
                      at scale
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Optimized queries, reducing database response time by 40%
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      Collaborated with cross-functional team of 8+ engineers
                      using Agile sprints and code reviews
                    </span>
                  </li>
                </ul>
                <div className="mt-4 pt-4 border-t border-primary/20 opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300">
                  <p className="text-sm text-muted-foreground italic">
                    Technologies: Python, NLP, Transformers, Pandas, REST APIs, CI/CD, Microservices
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* NSS Experience */}
          <div className="group backdrop-blur-md bg-card/60 p-8 rounded-2xl border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <img
                  src={nssLogo}
                  alt="NSS Logo"
                  className="w-24 h-24 object-contain"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-3">
                  <Award className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-dynapuff font-bold text-foreground">
                      NSS Volunteer
                    </h3>
                    <p className="text-lg text-accent font-semibold">
                      National Service Scheme
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground ml-9">
                  Led tech literacy campaigns impacting 500+ students
                </p>
                <div className="mt-4 pt-4 border-t border-accent/20 opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-20 transition-all duration-300">
                  <p className="text-sm text-muted-foreground italic">
                    Focus: Technology Education, Community Service, Student Mentorship
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ExperienceSection;
