import { Separator } from "../lightswind/separator";
import { motion } from "framer-motion";

export const AboutSection = () => {
  return (
    <motion.div
      id="about"
      className="text-foreground max-w-7xl mx-auto w-full px-6 py-12 space-y-4"
      initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="text-3xl font-bold">About Me</h2>
      <p className="text-muted-foreground text-sm max-w-3xl">
        I am a final-year Bachelor of Engineering student with strong proficiency in full-stack development. 
        Skilled in crafting dynamic web applications with seamless front-end and back-end integration, 
        I am passionate about building scalable solutions and continuously expanding my technical expertise. 
        Currently working on innovative projects including an Automated Parking System and exploring 
        DevOps & Deployment technologies for future growth.
      </p>
      <Separator />
    </motion.div>
  );
};
