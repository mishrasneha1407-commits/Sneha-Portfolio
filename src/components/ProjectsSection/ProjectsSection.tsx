"use client";

import { useState } from "react";
import { DragOrderList } from "../lightswind/DragOrderList";
import { motion } from "framer-motion";

export const ProjectsSection = () => {
  const [projects] = useState([
    {
      id: 1,
      title: "Automated Parking System",
      subtitle:
        "Final Year Project - Developing an innovative automated parking system using IoT sensors, computer vision, and web technologies with real-time parking availability and automated slot allocation.",
      date: "Present",
      link: "#",
      image:
        "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg",
    },
    {
      id: 2,
      title: "Thrift Store Web Application",
      subtitle:
        "Full-Stack E-commerce platform for thrift stores featuring user authentication, product catalog, shopping cart, payment integration, and admin dashboard built with React.js, Node.js, and MongoDB.",
      date: "August 2025",
      link: "#",
      image:
        "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg",
    },
    {
      id: 3,
      title: "HackSprit 1.0 Hackathon Project",
      subtitle:
        "Frontend Developer role in HackSprit 1.0 hackathon, contributing to innovative web solutions with responsive and interactive user interfaces using modern web technologies and frameworks.",
      date: "March 2025",
      link: "#",
      image:
        "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
    },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ when: "beforeChildren", staggerChildren: 0.1 }}
    >
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.h2
          className="text-3xl font-bold text-foreground mb-8 text-center"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Projects
        </motion.h2>
        <DragOrderList items={projects} />
      </section>
    </motion.div>
  );
};
