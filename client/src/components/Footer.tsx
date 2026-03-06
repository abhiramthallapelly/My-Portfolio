import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border/50 bg-background/50 backdrop-blur-md pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">
              Abhiram<span className="text-primary">.dev</span>
            </h2>
            <p className="text-muted-foreground">
              I like simple, fast sites that are easy to use on any screen.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3 rounded-full hover:bg-secondary transition-colors" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3 rounded-full hover:bg-secondary transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:abhiramthallapelli95@gmail.com" className="p-3 rounded-full hover:bg-secondary transition-colors" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-4 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:-translate-y-2 transition-transform duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Abhiram Thallapelly. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
