import { motion } from 'framer-motion';
import { Database, Code2, Cpu, Globe, ArrowRight } from 'lucide-react';
import profilePic from '../assets/profilePic.jpeg'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center overflow-hidden">
      
      {/* 1. BACKGROUND IMAGE WITH OVERLAY */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070" 
          alt="Tech Background" 
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay para lumitaw ang text (Gradient mula kaliwa-pakanan) */}
        <div className="absolute inset-0 bg-gradient-to-r from-base-100 via-base-100/90 to-base-100/40">
        </div>
      </div>

      <div className="container mx-auto px-6 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* 2. LEFT SIDE: TYPOGRAPHY FOCUS */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-primary"></div>
            <span className="text-primary font-black tracking-[0.3em] text-sm uppercase italic">BSIS Graduate</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-6">
            CRAFTING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              SYSTEMS
            </span> <br />
            WITH LOGIC.
          </h1>
          
          <p className="text-lg md:text-xl opacity-80 max-w-lg mb-10 leading-relaxed">
            I'm <span className="font-bold border-b-2 border-secondary">Arvin</span>, an aspiring Full-stack developer 
            dedicated to building functional applications and efficient database solutions.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="btn btn-primary btn-lg rounded-2xl group px-8">
              Explore Work 
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="btn btn-ghost btn-lg rounded-2xl hover:bg-base-200">
              Contact Me
            </button>
          </div>
        </motion.div>

        {/* 3. RIGHT SIDE: INTERACTIVE AVATAR & FLOATING ELEMENTS */}
        <div className="relative flex justify-center items-center">
          
          {/* Main Avatar Wrapper */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="relative w-72 h-72 md:w-96 md:h-96 z-20"
          >
            {/* Background Shape (Ang Blob/Glow sa likod ng pic) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-[40% 60% 70% 30% / 40% 50% 60% 50%] animate-blob blur-2xl opacity-30"></div>
            
            {/* Your Image - Placeholder muna */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-base-content/10 shadow-2xl">
              <img 
                src={profilePic} // PALITAN MO NG PIC MO DITO ARVIN
                alt="Arvin" 
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* FLOATING ELEMENTS - Interactive on Hover */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="absolute -top-6 -right-6 p-4 bg-base-100 rounded-2xl shadow-xl border border-primary/20 z-30 cursor-pointer"
            >
              <Code2 className="text-primary" size={32} />
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              whileHover={{ scale: 1.2, rotate: -10 }}
              className="absolute -bottom-6 -left-6 p-4 bg-base-100 rounded-2xl shadow-xl border border-secondary/20 z-30 cursor-pointer"
            >
              <Database className="text-secondary" size={32} />
            </motion.div>

            <motion.div 
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.2 }}
              className="absolute top-1/2 -right-12 p-3 bg-base-100 rounded-full shadow-lg border border-base-300 z-30"
            >
              <Globe className="text-accent" size={24} />
            </motion.div>
          </motion.div>

          {/* Decorative Circles in the background */}
          <div className="absolute top-0 left-0 w-full h-full border-2 border-dashed border-base-content/5 rounded-full animate-spin-slow"></div>
        </div>

      </div>
    </section>
  );
};

export default Hero;