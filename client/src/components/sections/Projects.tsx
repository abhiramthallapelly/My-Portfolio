import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const projects = [
  {
    title: "Secure File Encrypter",
    description: "A Java desktop tool I built to lock files with a password. It uses standard crypto libraries under the hood but keeps the interface simple.",
    tags: ["Java", "Cryptography", "Swing", "Security"],
    github: "#",
    demo: "#",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "Amazon Clone",
    description: "A small e‑commerce clone where I practiced product listing, a cart flow, and responsive layouts that feel close to a real store.",
    tags: ["React", "JavaScript", "CSS3", "Context API"],
    github: "#",
    demo: "#",
    color: "from-teal-400/20 to-blue-500/20"
  },
  {
    title: "Personal Portfolio Website",
    description: "This portfolio, where I experiment with layouts, animations, and different ways to present my work on both desktop and mobile.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    github: "#",
    demo: "#",
    color: "from-purple-500/20 to-pink-500/20"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="A selection of my recent work showcasing my technical abilities."
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative h-full"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative h-full glass-card rounded-3xl p-8 flex flex-col hover:-translate-y-2 transition-transform duration-300">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                  <a 
                    href={project.demo} 
                    className="flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a 
                    href={project.github}
                    className="p-2.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                    aria-label="View Source Code"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
