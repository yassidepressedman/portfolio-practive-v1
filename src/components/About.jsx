import { motion } from "framer-motion";
import { GraduationCap, MapPin, Coffee, Code } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-base-100">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <div className="mb-12">
          <h2 className="text-4xl font-black tracking-tight text-primary">
            WHO AM I?
          </h2>
          <div className="h-1 w-16 bg-secondary mt-2 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* LEFT SIDE: Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-xl leading-relaxed">
              I am <span className="font-bold text-primary italic underline decoration-secondary">Arvin</span>, 
              a BSIS (Information Systems) graduate.
            </p>
            <p className="text-lg opacity-80">
              Hindi man ako nagsimula bilang "pro" sa programming, ang hilig ko sa pagbuo ng mga bagay at pag-solve ng logic problems ang nagtulak sa akin na pasukin ang mundo ng <span className="font-bold">Full-stack Web Development</span>.
            </p>
            <p className="text-lg opacity-80">
              Sa ngayon, active akong nag-aaral ng <span className="text-secondary font-bold">MERN Stack</span> habang pinapatakbo ang aming family business sa water station equipment. Naniniwala ako na ang technology ay dapat nakakatulong sa pang-araw-araw na buhay.
            </p>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-base-200 rounded-lg text-primary"><GraduationCap size={20} /></div>
                <span className="text-sm font-medium">BSIS Grad</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-base-200 rounded-lg text-primary"><MapPin size={20} /></div>
                <span className="text-sm font-medium">PH Based</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-base-200 rounded-lg text-primary"><Code size={20} /></div>
                <span className="text-sm font-medium">Aspiring Dev</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-base-200 rounded-lg text-primary"><Coffee size={20} /></div>
                <span className="text-sm font-medium">Logic Lover</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Personal Card/Image or Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="card bg-base-200 shadow-xl border border-base-300 relative overflow-hidden group p-0"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700">
            </div>

            {/* Illustration */}
            <div className="flex justify-center items-center py-6">
              <img 
                src="https://img.freepik.com/free-vector/information-systems-concept-illustration_114360-6927.jpg" 
                alt="Information Systems Illustration" 
                className="w-48 h-48 md:w-56 md:h-56 object-contain"
              />
            </div>

            <div className="card-body p-8 pt-0">
              <h3 className="card-title text-2xl font-bold mb-4">A Little More...</h3>
              <ul className="space-y-4 relative z-10 text-sm">
                <li className="flex flex-col gap-1">
                  <span className="text-xs uppercase font-black text-secondary tracking-widest">Basketball</span>
                  <p>Kapag pagod na sa code, nag-shoshooting muna sa half-court para mag-relax.</p>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-xs uppercase font-black text-secondary tracking-widest">Hobbies</span>
                  <p>Nanonood ng anime (Wind Breaker / Hell's Paradise) para sa inspiration.</p>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-xs uppercase font-black text-secondary tracking-widest">Motivation</span>
                  <p className="italic">"Build projects that solve real-world problems."</p>
                </li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default About