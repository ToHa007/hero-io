import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FaStar, FaDownload, FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast'; 
import appData from '../../public/app.json';

const AppDetails = () => {
  const { id } = useParams();
  const [isInstalled, setIsInstalled] = useState(false);
  
  
  const app = appData.find(a => a.id === parseInt(id));

  useEffect(() => {
   
    const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
    if (installedApps.includes(parseInt(id))) {
      setIsInstalled(true);
    }
  }, [id]);

  const handleInstall = () => {
    const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
    
    if (!installedApps.includes(app.id)) {
      installedApps.push(app.id);
      localStorage.setItem('installedApps', JSON.stringify(installedApps));
      setIsInstalled(true);
      toast.success(`${app.title} installed successfully!`);
    }
  };

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h2 className="text-2xl font-bold">Relevant Not Found</h2>
        <Link to="/apps" className="mt-4 text-indigo-600 underline">Back to Apps</Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <Toaster position="top-center" />
      
      {/* Navigation Header */}
      <div className="container mx-auto px-4 py-8">
        <Link to="/apps" className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors mb-8">
          <FaArrowLeft /> Back to All Apps
        </Link>

        {/* --- APP INFORMATION SECTION --- */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-10 items-center">
          <img 
            src={app.image} 
            alt={app.title} 
            className="w-48 h-48 md:w-64 md:h-64 rounded-[2.5rem] object-cover shadow-lg"
          />
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl font-black text-slate-900 mb-2">{app.title}</h1>
            <p className="text-indigo-600 font-semibold mb-6">{app.companyName}</p>
            
            <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto md:mx-0">
              <div className="text-center border-r border-gray-100">
                <div className="flex items-center justify-center gap-1 font-bold text-slate-800">
                  {app.ratingAvg} <FaStar className="text-yellow-400" />
                </div>
                <p className="text-xs text-gray-400 uppercase">Rating</p>
              </div>
              <div className="text-center border-r border-gray-100">
                <div className="font-bold text-slate-800">{(app.downloads / 1000000).toFixed(1)}M</div>
                <p className="text-xs text-gray-400 uppercase">Downloads</p>
              </div>
              <div className="text-center">
                <div className="font-bold text-slate-800">{app.size} MB</div>
                <p className="text-xs text-gray-400 uppercase">Size</p>
              </div>
            </div>

            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className={`px-12 py-4 rounded-2xl font-bold text-lg transition-all flex items-center gap-2 mx-auto md:mx-0 ${
                isInstalled 
                ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 active:scale-95"
              }`}
            >
              {isInstalled ? <><FaCheckCircle /> Installed</> : "Install Now"}
            </button>
          </div>
        </div>

        {/* --- APP DESCRIPTION --- */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">About this app</h2>
          <p className="text-gray-600 leading-relaxed text-lg bg-white p-8 rounded-3xl border border-gray-100">
            {app.description}
          </p>
        </div>

        {/* --- APP REVIEW CHART --- */}
        <div className="mt-12 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Ratings & Reviews</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={app.ratings} layout="vertical" margin={{ left: 20, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="count" radius={[0, 10, 10, 0]} barSize={20}>
                  {app.ratings.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? '#7C5CFC' : '#CBD5E1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;