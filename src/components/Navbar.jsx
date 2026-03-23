import Status from './Status';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          QA_Engineer
        </h1>
        <div className="flex items-center gap-6">
          <ul className="hidden md:flex gap-6 text-sm text-slate-300">
            <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
            <li><a href="#skills" className="hover:text-primary transition-colors">Skills</a></li>
            <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
          </ul>
          <Status />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
