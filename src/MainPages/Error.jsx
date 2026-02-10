import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

const ErrorPage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Large 404 Visual */}
        <div className="relative">
          <h1 className="text-[12rem] md:text-[15rem] font-black text-gray-100 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <FaExclamationTriangle className="text-6xl md:text-8xl text-yellow-400 animate-bounce" />
          </div>
        </div>

        {/* Text Content */}
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 mb-4">
          Oops! Page Not Found
        </h2>
        <p className="text-gray-500 text-lg mb-10 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, 
          or is temporarily unavailable. Don't worry, even heroes get lost sometimes!
        </p>

        {/* Navigation Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200 transition-all active:scale-95"
        >
          <FaHome size={20} />
          Back to Homepage
        </Link>

        {/* Decorative Circles */}
        <div className="mt-12 flex justify-center gap-3">
          <div className="w-3 h-3 rounded-full bg-purple-400 opacity-20"></div>
          <div className="w-3 h-3 rounded-full bg-indigo-400 opacity-40"></div>
          <div className="w-3 h-3 rounded-full bg-cyan-400 opacity-60"></div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;