import { FaGooglePlay, FaApple, FaStar, FaDownload } from 'react-icons/fa';
import { useNavigate, Link } from 'react-router-dom';
import appData from '../../public/app.json'; 

const Home = () => {
  const navigate = useNavigate();
  
 
  const trendingApps = appData.slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen">

      <section className="pt-16 pb-0 px-4 text-center bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-6">
            We Build <br />
            <span className="text-transparent bg-clip-text bg-gradient-r from-purple-500 to-indigo-600">
              Productive Apps
            </span>
          </h1>
          
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            At HERO.IO, we craft innovative apps designed to make everyday life simpler, 
            smarter, and more exciting. Our goal is to turn your ideas into digital experiences.
          </p>

          {/* App Store Buttons */}
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <a 
              href="https://play.google.com/store/apps" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-3 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group"
            >
              <FaGooglePlay className="text-2xl text-[#3bccff]" /> 
              <div className="text-left">
                <span className="block text-sm font-bold text-slate-800">Google Play</span>
              </div>
            </a>

            <a 
              href="https://www.apple.com/app-store/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-3 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
            >
              <FaApple className="text-2xl text-slate-900" />
              <div className="text-left">
                <span className="block text-sm font-bold text-slate-800">App Store</span>
              </div>
            </a>
          </div>

          {/* Phone Mockup Area */}
          <div className="relative mx-auto max-w-md md:max-w-2xl">
            <img 
              src="https://i.postimg.cc/JzJD2m7f/hero.png" 
              alt="App UI" 
              className="w-full h-auto drop-shadow-2xl rounded-t-[2.5rem] block"
            />
            <div className="hidden md:block">
               <div className="absolute -left-4 top-1/4 w-14 h-14 bg-cyan-400 rounded-full flex items-center justify-center text-white shadow-lg text-xl">✓</div>
               <div className="absolute -right-4 top-1/3 w-14 h-14 bg-red-400 rounded-full flex items-center justify-center text-white shadow-lg text-xl">⌛</div>
               <div className="absolute -left-10 bottom-1/4 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg text-xl">⏻</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="bg-[#7C5CFC] py-16 text-white relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Trusted By Millions, Built For You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
            <div className="flex flex-col items-center">
              <span className="text-sm uppercase tracking-widest opacity-80">Total Downloads</span>
              <span className="text-5xl font-black my-2">29.6M</span>
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">21% More Than Last Month</span>
            </div>
            <div className="flex flex-col items-center border-y md:border-y-0 md:border-x border-white/20 py-8 md:py-0">
              <span className="text-sm uppercase tracking-widest opacity-80">Total Reviews</span>
              <span className="text-5xl font-black my-2">906K</span>
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">46% More Than Last Month</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-sm uppercase tracking-widest opacity-80">Active Apps</span>
              <span className="text-5xl font-black my-2">132+</span>
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full">31 More Will Launch</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- TRENDING APPS SECTION --- */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-2">Trending Apps</h2>
            <p className="text-gray-500">Explore our most popular productive tools</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingApps.map((app) => (
              <div 
                key={app.id} 
                onClick={() => navigate(`/app/${app.id}`)}
                className="bg-white p-6 rounded-3xl shadow-sm border border-transparent hover:border-indigo-500 hover:shadow-xl transition-all cursor-pointer group"
              >
                <img 
                  src={app.image} 
                  alt={app.title} 
                  className="w-20 h-20 rounded-2xl mb-4 object-cover shadow-inner group-hover:scale-110 transition-transform"
                />
                <h3 className="text-xl font-bold text-slate-900 mb-1">{app.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{app.companyName}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1 text-slate-700 font-semibold">
                    <FaStar className="text-yellow-400" />
                    {app.ratingAvg}
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <FaDownload className="text-indigo-500" />
                    {(app.downloads / 1000000).toFixed(1)}M
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link 
              to="/apps" 
              className="px-10 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              Show All Apps
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;