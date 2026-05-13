import { User, Code2, Briefcase, Mail } from 'lucide-react';

const Navbar = () => {
  const navLinks = (
    <>
      <li>
        <a href="#about" className="flex items-center gap-2">
          <User size={18} /> About
        </a>
      </li>
      <li>
        <a href="#projects" className="flex items-center gap-2">
          <Briefcase size={18} /> Projects
        </a>
      </li>
      <li>
        <a href="#skills" className="flex items-center gap-2">
          <Code2 size={18} /> Skills
        </a>
      </li>
      <li>
        <a href="#contact" className="flex items-center gap-2 font-bold text-primary">
          <Mail size={18} /> Contact Me
        </a>
      </li>
    </>
  );
  
  return (
    <div className='navbar bg-base-100/80 backdrop-blur-md px-4 md:px-10 sticky top-0 z-50 shadow-sm'>
      <div className='navbar-start'>
        <div className='dropdown'>
          <div tabIndex={0} role='button' className='btn btn-ghost lg:hidden'>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 border border-base-200">
            {navLinks}
          </ul>
        </div>
        <a className="btn btn-ghost text-2xl font-black text-primary tracking-tighter">RVN</a>
      </div>

      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium gap-2">
          {navLinks}
        </ul>
      </div>
    </div>
  )
}

export default Navbar