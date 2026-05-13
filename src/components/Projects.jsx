import { motion } from "framer-motion";
import { Code, ExternalLink, FolderCode } from 'lucide-react';
import { projectData } from '../data/projects';

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-base-200">
      <div className="max-w-6xl mx-auto px-4">

        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight uppercase">Featured Projects</h2>
          <div className="h-1.5 w-24 bg-primary mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 opacity-70">Mga application na binuo ko habang nag-aaral ng Fullstack Development.</p>
        </div>

        {/* Projects Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ 
                delay: index * 0.1, // Stagger effect para hindi sabay-sabay
                duration: 0.5,
                ease: "easeOut"
              }}
            className="group card bg-base-100 shadow-xl overflow-hidden border border-base-300 hover:border-primary/50 transition-all"
            >
              <div className="card-body p-8">

                {/* Category Badge */}
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform">
                    <FolderCode size={24} />
                  </div>
                  <div className="badge badge-outline opacity-50 uppercase text-[10px] font-bold tracking-widest p-3">
                    {project.category}
                  </div>
                </div>

                <h3 className="card-title text-2xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm opacity-70 leading-relaxed mt-2">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tech.map((t) =>(
                    <span key={t} className="px-3 py-1 bg-base-200 rounded-full text-[12px] font-medium uppercase tracking-tighter">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="card-actions justify-end mt-8 border-t border-base-200 pt-6 gap-4">
                  <a href={project.link} className="btn btn-ghost btn-sm gap-2 hover:bg-primary/10">
                  <Code size={18} /> Code
                  </a>
                  <button className="btn btn-primary btn-sm gap-2 rounded-lg">
                    <ExternalLink size={18} /> Demo
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;