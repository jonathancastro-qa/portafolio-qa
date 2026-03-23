import { Settings, Shield, Terminal, Zap, FileCode2, GitMerge } from 'lucide-react';

const Skills = () => {
  const tools = [
    { name: 'Cypress / Playwright', icon: <Terminal className="w-6 h-6 text-primary" />, desc: 'End-to-end user flows.' },
    { name: 'Jest / Vitest', icon: <Zap className="w-6 h-6 text-accent" />, desc: 'Unit and integration testing.' },
    { name: 'GitHub Actions / GitLab CI', icon: <GitMerge className="w-6 h-6 text-purple-400" />, desc: 'Pipeline orchestration.' },
    { name: 'Postman / REST Assured', icon: <FileCode2 className="w-6 h-6 text-orange-400" />, desc: 'API automation.' },
    { name: 'Docker / K8s', icon: <Settings className="w-6 h-6 text-blue-400" />, desc: 'Containerized staging environments.' },
    { name: 'Security Scans', icon: <Shield className="w-6 h-6 text-rose-400" />, desc: 'SAST/DAST integrations.' },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Core Expertise</h2>
        
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/30 transition-colors">
              <div className="mb-4 p-3 bg-dark/50 inline-block rounded-xl">
                {tool.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{tool.name}</h3>
              <p className="text-slate-400">{tool.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
