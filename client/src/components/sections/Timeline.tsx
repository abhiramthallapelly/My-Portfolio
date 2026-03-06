import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const timelineItems = [
  {
    type: "education",
    title: "B-Tech in Computer Science and Engineering",
    institution: "University (CSE)",
    period: "2023 – 2027",
    details: "Current GPA: 7.35",
    icon: <GraduationCap className="w-6 h-6 text-blue-500" />
  },
  {
    type: "education",
    title: "Diploma in Computer Engineering",
    institution: "Polytechnic college",
    period: "Graduated",
    details: "Percentage: 80%",
    icon: <GraduationCap className="w-6 h-6 text-teal-500" />
  },
  {
    type: "education",
    title: "Secondary Education",
    institution: "High school",
    period: "Completed",
    details: "GPA: 9.8",
    icon: <GraduationCap className="w-6 h-6 text-purple-500" />
  },
  {
    type: "certification",
    title: "Oracle Cloud Infrastructure 2025",
    institution: "Oracle",
    period: "2025",
    details: "Certified Generative AI Professional",
    icon: <Award className="w-6 h-6 text-orange-500" />
  },
  {
    type: "certification",
    title: "Java Certification",
    institution: "Infosys Springboard",
    period: "Completed",
    details: "Comprehensive Java Programming",
    icon: <Award className="w-6 h-6 text-red-500" />
  },
  {
    type: "certification",
    title: "Cloud Computing Certificate",
    institution: "NPTEL",
    period: "Completed",
    details: "Fundamentals of Cloud Infrastructure",
    icon: <Award className="w-6 h-6 text-green-500" />
  }
];

export function Timeline() {
  return (
    <section id="timeline" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading 
          title="Education & Certifications" 
          subtitle="My academic journey and professional qualifications."
        />

        <div className="relative mt-12">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border block md:hidden" />

          <div className="space-y-12">
            {timelineItems.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full glass-card z-10 shadow-md border-4 border-background">
                    {item.icon}
                  </div>

                  {/* Content Box */}
                  <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${
                    isEven ? "md:pr-16 text-left md:text-right" : "md:pl-16 text-left"
                  }`}>
                    <div className="glass-card p-6 rounded-2xl hover:shadow-xl transition-shadow duration-300 relative group">
                      {/* Subtile background gradient on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
                      
                      <div className="relative">
                        <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-primary bg-primary/10 rounded-full">
                          {item.period}
                        </span>
                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                        <h4 className="text-muted-foreground font-medium mb-2">{item.institution}</h4>
                        <p className="text-foreground/80 font-medium">{item.details}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
