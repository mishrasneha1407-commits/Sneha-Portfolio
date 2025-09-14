import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "../lightswind/card";
import { Badge } from "../lightswind/badge";
import { Mail, Phone, MapPin, Download } from "lucide-react";

export const ContactSection = () => {
  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      value: "mishrasneha1407@gmail.com",
      link: "mailto:mishrasneha1407@gmail.com",
    },
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Phone",
      value: "+91 9619004065",
      link: "tel:+919619004065",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: "Location",
      value: "Pune, MH",
      link: "#",
    },
  ];

  const futureInterests = [
    "CI/CD",
    "Docker",
    "Kubernetes",
    "AWS",
    "GCP",
    "Azure",
    "Serverless",
  ];

  return (
    <motion.section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-12 space-y-8"
      initial={{ opacity: 0, y: 50, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className="text-center space-y-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold">Get In Touch</h2>
        <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
          I'm always open to discussing new opportunities, collaborations, and 
          innovative projects. Let's connect and build something amazing together!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {contactInfo.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.link}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="text-primary">{contact.icon}</div>
                <div>
                  <p className="text-sm font-medium">{contact.label}</p>
                  <p className="text-xs text-muted-foreground">{contact.value}</p>
                </div>
              </motion.a>
            ))}
            
            {/* Download Resume Button */}
            <motion.a
              href="/Sneha Resume.pdf"
              download="Sneha_Mishra_Resume.pdf"
              className="flex items-center justify-center space-x-2 w-full mt-6 p-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Download className="h-4 w-4" />
              <span className="text-sm font-medium">Download Resume</span>
            </motion.a>
          </CardContent>
        </Card>

        {/* Future Learning Interests */}
        <Card>
          <CardHeader>
            <CardTitle>Future Learning Interests</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              I'm passionate about expanding my expertise in DevOps & Deployment technologies:
            </p>
            <div className="flex flex-wrap gap-2">
              {futureInterests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    delay: index * 0.1, 
                    type: "spring", 
                    stiffness: 200, 
                    damping: 10 
                  }}
                  viewport={{ once: true }}
                >
                  <Badge variant="outline" className="text-xs">
                    {interest}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
};
