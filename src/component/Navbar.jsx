import { Link, NavLink } from 'react-router-dom';
import { FaGithub, FaRocket } from 'react-icons/fa';

const Navbar = () => {

  const navLinkStyles = ({ isActive }) => 
    isActive 
      ? "text-indigo-600 font-bold border-b-2 border-indigo-600 rounded-none pb-1" 
      : "text-gray-600 hover:text-indigo-600 transition-colors pb-1";

  return (
    <nav className="navbar bg-white/80 backdrop-blur-md sticky top-0 z-50 px-4 md:px-12 py-4 border-b border-gray-100">
      {/* --- LOGO SECTION --- */}
      <div className="navbar-start">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:rotate-12 transition-transform">
            <FaRocket size={20} />
          </div>
          <span className="font-black text-2xl tracking-tighter text-slate-900">
            HERO.IO
          </span>
        </Link>
      </div>

      {/* --- NAVIGATION LINKS --- */}
      <div className="navbar-center hidden lg:flex">
        <ul className="flex items-center gap-8 uppercase text-xs tracking-widest">
          <li>
            <NavLink to="/" className={navLinkStyles}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/apps" className={navLinkStyles}>
              Apps
            </NavLink>
          </li>
          <li>
            <NavLink to="/installation" className={navLinkStyles}>
              Installation
            </NavLink>
          </li>
        </ul>
      </div>

      {/* --- ACTION BUTTON --- */}
      <div className="navbar-end">
        <a 
          href="https://github.com/ToHa007" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn bg-slate-900 hover:bg-indigo-600 text-white border-none rounded-xl normal-case px-6 flex items-center gap-2 transition-all shadow-md"
        >
          <FaGithub className="text-xl" />
          <span className="hidden sm:inline">Contribute</span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;