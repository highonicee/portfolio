import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { z } from "zod";
import ParallaxBackground from "@/components/ParallaxBackground";
import contactBg from "@/assets/tulips.png";

const contactSchema = z.object({
  name: z.string().trim().nonempty({ message: "Name cannot be empty" }).max(100),
  email: z.string().trim().email({ message: "Invalid email address" }).max(255),
  message: z.string().trim().nonempty({ message: "Message cannot be empty" }).max(1000),
});

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
  const TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";
  const PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = contactSchema.safeParse({ name, email, message });
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      toast({
        title: "Validation error",
        description: first?.message ?? "Please check your inputs",
        variant: "destructive",
      });
      return;
    }

    if ([SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY].some((v) => v.startsWith("YOUR_"))) {
      toast({
        title: "Email not configured",
        description: "Please add your EmailJS IDs in ContactSection.tsx",
        variant: "destructive",
      });
      return;
    }

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: name, reply_to: email, message },
        { publicKey: PUBLIC_KEY },
      );

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });

      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      toast({
        title: "Failed to send",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden min-h-screen py-20 px-4 bg-gradient-to-br from-background via-primary/5 to-background"
    >
      <ParallaxBackground image={contactBg} />
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block p-3 bg-primary/10 rounded-full mb-4">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl font-dynapuff font-bold text-foreground mb-4">
            Get In Touch
          </h2>
        </div>

        <div className="backdrop-blur-md bg-card/60 p-8 rounded-2xl border border-border/50 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your message..."
                className="w-full min-h-[150px]"
              />
            </div>

            <Button type="submit" size="lg" className="w-full gap-2">
              <Send className="w-4 h-4" />
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;
