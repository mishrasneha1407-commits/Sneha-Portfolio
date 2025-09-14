import { ScrollTimeline } from "../lightswind/scroll-timeline";
import { Briefcase, Award, Layers, Users, Globe } from "lucide-react";

export const CareerTimeline = () => {
  const careerEvents = [
    {
      year: "Present",
      title: "Automated Parking System",
      subtitle: "Final Year Project",
      description:
        "Currently developing an innovative automated parking system using IoT sensors, computer vision, and web technologies. The system includes real-time parking availability, automated slot allocation, and a user-friendly web interface for seamless parking management.",
      icon: <Layers className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "August 2025",
      title: "Thrift Store Web Application",
      subtitle: "Full-Stack Project",
      description:
        "Developed a comprehensive e-commerce platform for thrift stores featuring user authentication, product catalog, shopping cart, payment integration, and admin dashboard. Built with React.js frontend, Node.js backend, and MongoDB database.",
      icon: <Briefcase className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "March 2025",
      title: "Frontend Developer",
      subtitle: "HackSprit 1.0 Hackathon",
      description:
        "Participated in HackSprit 1.0 hackathon as a Frontend Developer, contributing to innovative web solutions. Collaborated with team members to create responsive and interactive user interfaces using modern web technologies and frameworks.",
      icon: <Award className="h-4 w-4 mr-2 text-primary" />,
    },
    {
      year: "2022 – 2026",
      title: "Computer Engineering Student",
      subtitle: "ISBM College of Engineering",
      description:
        "Pursuing Bachelor of Computer Engineering with focus on full-stack development, software engineering, and computer science fundamentals. Actively learning and implementing modern technologies including React.js, Node.js, Python, and various databases.",
      icon: <Users className="h-4 w-4 mr-2 text-primary" />,
    },
  ];

  return (
    <div id="career">
      <ScrollTimeline
        events={careerEvents}
        title="Career Journey"
        subtitle="An evolving path of leadership, innovation, and impact"
        animationOrder="staggered"
        cardAlignment="alternating"
        cardVariant="elevated"
        parallaxIntensity={0.15}
        revealAnimation="fade"
        progressIndicator={true}
        lineColor="bg-primary/20"
        activeColor="bg-primary"
        progressLineWidth={3}
        progressLineCap="round"
      />
    </div>
  );
};
