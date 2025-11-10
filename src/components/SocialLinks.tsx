import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";

const SocialLinks = () => {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex gap-4">
      <Button
        size="lg"
        className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        asChild
      >
        <a
          href="https://github.com/highonicee"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Github className="w-8 h-8" />
        </a>
      </Button>
      <Button
        size="lg"
        className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        asChild
      >
        <a
          href="https://www.linkedin.com/in/ritika-yadav-b27344286/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-8 h-8" />
        </a>
      </Button>
      <Button
        size="lg"
        className="w-16 h-16 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        asChild
      >
        <a href="mailto:ritikayadav2005@gmail.com" aria-label="Email">
          <Mail className="w-8 h-8" />
        </a>
      </Button>
    </div>
  );
};

export default SocialLinks;
