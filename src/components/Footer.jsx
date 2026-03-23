import { ExternalLink, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/10 bg-dark mt-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} QA Engineer. Built with Vite + React.
        </p>
        <div className="flex gap-4">
          <a href="#" className="p-2 rounded-full bg-card hover:bg-primary/20 text-slate-400 hover:text-primary transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="p-2 rounded-full bg-card hover:bg-primary/20 text-slate-400 hover:text-primary transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="mailto:hello@example.com" className="p-2 rounded-full bg-card hover:bg-primary/20 text-slate-400 hover:text-primary transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
