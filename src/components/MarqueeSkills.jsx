import { motion } from 'framer-motion';
import { Database, Layout, Server, Terminal, Cpu, Globe, Zap, Code2 } from 'lucide-react';

const roadmap = [
  { year: "2024", title: "The Foundation", desc: "Nagsimula sa Logic, C++, at Web basics.", color: "bg-blue-500" },
  { year: "2025", title: "BSIS Graduate", desc: "Deep dive sa Database (SQL) at Systems.", color: "bg-purple-500" },
  { year: "2026", title: "MERN Stack Era", desc: "Building Fullstack apps and POS systems.", color: "bg-green-500" },
];

const techTools = [
  { name: "React", icon: <Layout className="text-blue-400" /> },
  { name: "Node.js", icon: <Server className="text-green-500" /> },
  { name: "MongoDB", icon: <Database className="text-emerald-500" /> },
  { name: "PostgreSQL", icon: <Database className="text-blue-600" /> },
  { name: "Tailwind", icon: <Globe className="text-cyan-400" /> },
  { name: "Express", icon: <Zap className="text-yellow-500" /> },
  { name: "JavaScript", icon: <Terminal className="text-yellow-400" /> },
  { name: "NC II CSS", icon: <Cpu className="text-red-500" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-base-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* --- PART 1: HORIZONTAL TIMELINE --- */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight uppercase italic">My Growth</h2>
          <div className="h-1.5 w-20 bg-primary mx-auto mt-2 rounded-full"></div>
        </div>

        <div className="relative mb-32">
          {/* Desktop Line */}
          <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-base-300"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {roadmap.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: index * 0.2 }}
                className="flex flex-col items-center md:items-start"
              >
                <div className={`w-12 h-12 ${step.color} text-white rounded-full flex items-center justify-center font-bold mb-6 shadow-xl ring-8 ring-base-100 relative z-20`}>
                  {index + 1}
                </div>
                <div className="bg-base-200 p-6 rounded-3xl border border-base-300 w-full hover:shadow-xl transition-all group">
                  <span className="text-primary font-black text-2xl">{step.year}</span>
                  <h3 className="text-xl font-bold mt-1 group-hover:text-secondary transition-colors">{step.title}</h3>
                  <p className="text-sm opacity-70 mt-3">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- PART 2: INFINITE MARQUEE --- */}
        <div className="text-center mb-10">
          <p className="text-sm uppercase tracking-[0.3em] font-bold opacity-50">Current Tech Stack & Tools</p>
        </div>
      </div>

      {/* Full-width Marquee Area */}
      <div className="bg-base-200/50 py-12 border-y border-base-300 relative">
        <div className="flex w-max">
          <motion.div
            className="flex gap-16 pr-16"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {[...techTools, ...techTools].map((tool, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="p-4 bg-base-100 rounded-2xl shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  {tool.icon}
                </div>
                <span className="text-2xl font-black uppercase tracking-tighter opacity-20 group-hover:opacity-100 transition-opacity">
                  {tool.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;