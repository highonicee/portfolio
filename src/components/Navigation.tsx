import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import { useToast } from "@/hooks/use-toast";

const Navigation = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["about", "projects", "skills", "experience", "art"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <button
          onClick={() => scrollToSection("about")}
          className="text-2xl font-dynapuff font-bold text-primary hover:text-accent transition-colors"
        >
          Ritika Yadav
        </button>
        <div className="flex gap-2 items-center">
          {[
            { id: "about", label: "About" },
            { id: "projects", label: "Projects" },
            { id: "skills", label: "Skills" },
            { id: "experience", label: "Experience" },
            { id: "art", label: "Art" },
          ].map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => scrollToSection(item.id)}
              className={`font-dynapuff transition-colors ${
                activeSection === item.id
                  ? "text-primary font-semibold"
                  : "text-foreground/70 hover:text-primary"
              }`}
            >
              {item.label}
            </Button>
          ))}
          <Button
            variant="default"
            className="font-dynapuff ml-2"
            onClick={() =>
              toast({ title: "Coming soon", description: "Resume will be available shortly." })
            }
          >
            Resume
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
