const Footer = () => {
  return (
    <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded">
      <div className="grid grid-flow-col gap-4">
        <a href="#home" className="link link-hover font-bold uppercase tracking-widest text-xs">Home</a> 
        <a href="#projects" className="link link-hover font-bold uppercase tracking-widest text-xs">Projects</a> 
        <a href="#contact" className="link link-hover font-bold uppercase tracking-widest text-xs">Contact</a>
      </div> 
      <div>
        <div className="grid grid-flow-col gap-4">
          {/* Pwede mong ilagay dito ang links ng Social Media mo */}
          <p className="text-sm opacity-50 italic">
            © {new Date().getFullYear()} - Built with React & Coffee by Arvin
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;