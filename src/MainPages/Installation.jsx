import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import appData from '../../public/app.json';
import { FaTrash, FaDownload, FaStar, FaExternalLinkAlt } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
  
    const timer = setTimeout(() => {
      fetchInstalledApps();
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const fetchInstalledApps = () => {
    const savedIds = JSON.parse(localStorage.getItem('installedApps') || '[]');

    const filtered = appData.filter(app => savedIds.includes(app.id));
    setInstalledApps(filtered);
  };

  const handleUninstall = (e, id, title) => {
    e.stopPropagation(); 
    const savedIds = JSON.parse(localStorage.getItem('installedApps') || '[]');
    const updatedIds = savedIds.filter(appId => appId !== id);
    
    // Update LocalStorage
    localStorage.setItem('installedApps', JSON.stringify(updatedIds));
    
    // Update UI State
    fetchInstalledApps();
    
    // Show Toast Requirement
    toast.error(`${title} uninstalled successfully`);
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <span className="loading loading-spinner loading-lg text-indigo-600"></span>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Title Section */}
      <div className="bg-white py-12 border-b border-gray-200 mb-10">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-black text-slate-900 mb-2 text-center">My Installations</h1>
          <p className="text-gray-500 text-center">Manage all your installed productive tools in one place</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {installedApps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {installedApps.map((app) => (
              <div 
                key={app.id}
                onClick={() => navigate(`/app/${app.id}`)}
                className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition-all cursor-pointer group relative"
              >
                {/* App Icon */}
                <img 
                  src={app.image} 
                  alt={app.title} 
                  className="w-20 h-20 rounded-2xl object-cover"
                />

                {/* Info */}
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors">
                    {app.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <FaStar className="text-yellow-400" /> {app.ratingAvg}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaDownload className="text-indigo-400" /> {(app.downloads / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-3">
                    <button 
                      onClick={(e) => handleUninstall(e, app.id, app.title)}
                      className="btn btn-sm btn-ghost text-red-500 hover:bg-red-50 rounded-lg flex items-center gap-1 normal-case"
                    >
                      <FaTrash size={12} /> Uninstall
                    </button>
                    <button className="btn btn-sm btn-ghost text-indigo-500 hover:bg-indigo-50 rounded-lg normal-case">
                      Open <FaExternalLinkAlt size={10} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <div className="text-6xl mb-4">📥</div>
            <h3 className="text-2xl font-bold text-slate-400">No Apps Installed Yet</h3>
            <p className="text-gray-500 mt-2 mb-6">Explore our store and find tools to boost your productivity.</p>
            <button 
              onClick={() => navigate('/apps')}
              className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all"
            >
              Browse Apps
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Installation;