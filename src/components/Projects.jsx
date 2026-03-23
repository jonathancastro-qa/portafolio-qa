import { projects } from '../data/projects';

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="group relative p-8 rounded-2xl bg-gradient-to-b from-card to-dark border border-white/10 hover:border-primary/50 transition-all"
            >
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                {proj.title}
              </h3>
              <p className="text-slate-400 mb-6">{proj.description}</p>
              <div className="flex flex-wrap gap-2">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-dark rounded-full text-slate-300 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
