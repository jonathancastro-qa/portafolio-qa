const Hero = () => {
  return (
    <section id="about" className="pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Automating Quality, <br />
          <span className="text-primary">Securing Releases.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          Senior QA Automation Engineer specialized in establishing robust CI/CD pipelines,
          E2E testing frameworks, and shifting quality left.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#projects" className="px-6 py-3 rounded-lg bg-primary hover:bg-primary/90 text-dark font-semibold transition-colors">
            View Projects
          </a>
          <a href="mailto:hello@example.com" className="px-6 py-3 rounded-lg bg-card hover:bg-slate-700 border border-slate-700 text-white font-medium transition-colors">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
