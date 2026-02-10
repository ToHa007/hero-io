import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import appData from '../../public/app.json';
import { FaSearch, FaDownload, FaStar } from 'react-icons/fa';

const Apps = () => {
  const [apps, setApps] = useState(appData);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);


  const filteredApps = apps
    .filter(app => app.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === "high-low") return b.downloads - a.downloads;
      if (sortOrder === "low-high") return a.downloads - b.downloads;
      return 0;
    });

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Title Section */}
      <div className="bg-white py-12 border-b border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-black text-slate-900 mb-2">Explore All Apps</h1>
          <p className="text-gray-500">Discover your next favorite tool from our curated collection</p>
        </div>
      </div>

      {/* Search and Sort Bar */}
      <div className="container mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="font-bold text-slate-700">
            Total Apps: <span className="text-indigo-600">{filteredApps.length}</span>
          </div>

          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search apps by title..."
                className="input input-bordered pl-10 w-full md:w-80 rounded-xl"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Sort Dropdown */}
            <select 
              className="select select-bordered rounded-xl"
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Sort by Downloads</option>
              <option value="high-low">High to Low</option>
              <option value="low-high">Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* App Grid Section */}
      <div className="container mx-auto px-4 mt-10">
        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredApps.map((app) => (
              <div 
                key={app.id}
                onClick={() => navigate(`/app/${app.id}`)}
                className="card bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group rounded-3xl overflow-hidden"
              >
                <figure className="px-6 pt-6">
                  <img src={app.image} alt={app.title} className="rounded-2xl w-full aspect-square object-cover group-hover:scale-105 transition-transform" />
                </figure>
                <div className="card-body p-6">
                  <h2 className="card-title text-slate-900 font-bold">{app.title}</h2>
                  <p className="text-gray-500 text-sm line-clamp-1">{app.companyName}</p>
                  
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
                      <FaDownload className="text-indigo-500" />
                      {(app.downloads / 1000000).toFixed(1)}M
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
                      <FaStar className="text-yellow-400" />
                      {app.ratingAvg}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-gray-400">No App Found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search term.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;