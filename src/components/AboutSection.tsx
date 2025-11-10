import ritikaAvatar from "@/assets/ritika-avatar.png";
import { motion } from "framer-motion";
import ParallaxBackground from "@/components/ParallaxBackground";

const AboutSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      id="about" 
      className="min-h-screen flex items-center justify-center py-20 px-4 relative overflow-hidden"
    >
      <ParallaxBackground image={ritikaAvatar} overlayClassName="bg-background/90 backdrop-blur-xl" />
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="relative backdrop-blur-md bg-card/30 p-2 rounded-2xl border border-border/50 shadow-2xl">
                <img
                  src={ritikaAvatar}
                  alt="Ritika Yadav"
                  className="w-80 h-80 object-contain rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                />
              </div>
            </div>
          </div>
          <div className="space-y-6 backdrop-blur-md bg-card/40 p-8 rounded-2xl border border-border/50">
            <h1 className="text-5xl font-dynapuff font-bold text-foreground">
              About me!
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Heyyy, I'm <span className="text-primary font-semibold">Ritika Yadav</span> — an
              Electronics and Communication Engineering student who's equally at home in the world
              of Computer Science. I love building projects that mix logic, design, and purpose —
              from web apps that visualize materials data to productivity tools that help people
              focus better.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm curious by nature, hands-on with technology, and always learning something new —
              whether it's about circuits, code, or crafting better user experiences.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
