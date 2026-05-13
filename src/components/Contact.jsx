import { motion } from 'framer-motion';
import { Mail, Send, MapPin, User, MessageCircle, Sparkles, Terminal } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-base-100 relative overflow-hidden">
      
      {/* --- FLOATING ELEMENTS --- */}
      <motion.div                                                                      
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[5%] opacity-20 hidden lg:block"
      >
        <Terminal size={60} className="text-primary" />
      </motion.div>

      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 right-[5%] opacity-20 hidden lg:block"
      >
        <Sparkles size={60} className="text-secondary" />
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* LEFT SIDE: INFO */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-none">
                Let's <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Connect.</span>
              </h2>
              <p className="mt-6 text-lg opacity-70 leading-relaxed">
                Ready ka na bang simulan ang project mo? Send me a message at pag-usapan natin ang logic sa likod niyan!
              </p>
            </div>

            <div className="space-y-4">
              <motion.div whileHover={{ x: 10 }} className="flex items-center gap-6 p-6 bg-base-200/50 rounded-[2rem] border border-base-300">
                <div className="p-4 bg-primary text-white rounded-2xl shadow-lg shadow-primary/30">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase font-black opacity-40">Email</p>
                  <p className="text-xl font-bold italic">arvin.dev@email.com</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: THE INTERACTIVE FORM */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-base-200 p-8 md:p-12 rounded-[3.5rem] border border-base-300 shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative"
          >
            <form className="space-y-6">
              
              {/* Input Group Template */}
              {[
                { icon: <User size={20} />, type: "text", placeholder: "Full Name" },
                { icon: <Mail size={20} />, type: "email", placeholder: "Email Address" }
              ].map((input, i) => (
                <div key={i} className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 group-focus-within:text-primary transition-all z-10">
                    {input.icon}
                  </div>
                  <input 
                    type={input.type} 
                    placeholder={input.placeholder}
                    className="w-full pl-16 pr-6 h-16 bg-base-100 rounded-2xl border-2 border-transparent 
                               focus:border-primary shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] 
                               focus:shadow-xl transition-all duration-300 outline-none text-lg"
                  />
                </div>
              ))}

              {/* Textarea */}
              <div className="relative group">
                <div className="absolute left-6 top-6 opacity-30 group-focus-within:opacity-100 group-focus-within:text-primary transition-all z-10">
                  <MessageCircle size={20} />
                </div>
                <textarea 
                  placeholder="Your Message..." 
                  className="w-full pl-16 pr-6 pt-5 h-40 bg-base-100 rounded-2xl border-2 border-transparent 
                             focus:border-primary shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] 
                             focus:shadow-xl transition-all duration-300 outline-none text-lg"
                ></textarea>
              </div>

              {/* Submit Button */}
              <motion.button 
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary w-full h-16 rounded-2xl text-lg font-black uppercase italic shadow-lg shadow-primary/20 gap-3 border-none"
              >
                Send Message <Send size={20} />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;