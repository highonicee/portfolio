import catsImg from "@/assets/cats.png";
import drawingImg from "@/assets/drawing.png";
import turtleImg from "@/assets/turtle.png";
import pasteryImg from "@/assets/pastery.png";
import tulipsImg from "@/assets/tulips.png";
import sceneryImg from "@/assets/scenery.png";
import whaleImg from "@/assets/whale.png";
import birdsImg from "@/assets/birds.png";
import { motion } from "framer-motion";

const ArtSection = () => {
  const artImages = [
    { id: 1, src: catsImg, alt: "Cats artwork" },
    { id: 2, src: drawingImg, alt: "Drawing artwork" },
    { id: 3, src: turtleImg, alt: "Turtle artwork" },
    { id: 4, src: pasteryImg, alt: "Pastry artwork" },
    { id: 5, src: tulipsImg, alt: "Tulips artwork" },
    { id: 6, src: sceneryImg, alt: "Scenery artwork" },
    { id: 7, src: whaleImg, alt: "Whale artwork" },
    { id: 8, src: birdsImg, alt: "Birds artwork" },
  ];

  return (
    <motion.section
      id="art"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="min-h-screen py-20 px-4 relative"
    >
      {/* Decorative flowers */}
      <div className="absolute top-10 left-10 text-6xl opacity-70 animate-pulse">🌸</div>
      <div className="absolute top-32 right-16 text-5xl opacity-60 rotate-12">🌺</div>
      <div className="absolute bottom-20 left-20 text-7xl opacity-50 -rotate-12">🌻</div>
      <div className="absolute bottom-40 right-12 text-6xl opacity-70">🌷</div>
      <div className="absolute top-1/2 left-8 text-5xl opacity-60 rotate-45">🌼</div>
      <div className="absolute top-1/3 right-10 text-6xl opacity-50 -rotate-45">🌹</div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-dynapuff font-bold text-foreground mb-4">My Art Gallery</h2>
          <p className="text-xl text-muted-foreground">
            Creative expressions and artistic endeavors 🎨
          </p>
        </div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {artImages.map((img, index) => (
            <div
              key={img.id}
              className="break-inside-avoid rounded-xl overflow-hidden backdrop-blur-md bg-card/80 border-2 border-primary/20 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img 
                src={img.src} 
                alt={img.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ArtSection;
