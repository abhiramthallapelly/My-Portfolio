import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { Code2, Layout, Lightbulb } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <Code2 className="w-8 h-8 text-blue-500" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code is my top priority."
    },
    {
      icon: <Layout className="w-8 h-8 text-teal-400" />,
      title: "Pixel Perfect",
      description: "Translating designs into exact, responsive, and beautiful user interfaces."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-purple-500" />,
      title: "Problem Solver",
      description: "Tackling complex challenges with elegant and user-centric solutions."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="About Me" 
          subtitle="Frontend developer from Hyderabad who enjoys building small, useful things for the web."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-muted-foreground">
              I work mainly with <strong className="text-foreground">HTML, CSS, JavaScript, and React</strong>, and I care a lot about clear layouts, readable code, and small details that make an interface feel polished.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm currently studying B‑Tech in Computer Science and Engineering (2023–2027). Most of my learning comes from building side projects, trying ideas, and slowly improving them over time.
            </p>
            
            <div className="pt-6 border-t border-border">
              <div className="flex flex-wrap gap-8">
                <div>
                  <h4 className="text-4xl font-bold text-foreground mb-1">10+</h4>
                  <p className="text-sm text-muted-foreground">Projects Completed</p>
                </div>
                <div>
                  <h4 className="text-4xl font-bold text-foreground mb-1">100%</h4>
                  <p className="text-sm text-muted-foreground">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6"
          >
            {features.map((feature, idx) => (
              <div key={idx} className="glass-card p-6 rounded-2xl flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="p-3 bg-background/50 rounded-xl">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
