import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyAPI } from '../services/api';

function Home() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const fetchProperties = async () => {
      try {
        const response = await propertyAPI.getAll();
        setProperties(response.data);
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-sm opacity-90">Welcome back,</p>
            <h1 className="text-2xl font-bold">{user?.name || 'User'}</h1>
          </div>
          <button 
            onClick={() => navigate('/notifications')}
            className="relative bg-white/20 p-3 rounded-full backdrop-blur-sm"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search properties..."
            onClick={() => navigate('/search')}
            readOnly
            className="w-full py-4 px-6 pr-12 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none shadow-lg"
          />
          <svg 
            className="absolute right-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Section Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Top Properties</h2>
          <button 
            onClick={() => navigate('/search')}
            className="text-blue-600 text-sm font-semibold"
          >
            See All
          </button>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {properties.slice(0, 6).map((property) => (
            <div
              key={property._id}
              onClick={() => navigate(`/property/${property._id}`)}
              className="bg-white rounded-2xl shadow-md overflow-hidden active:scale-95 transition-transform"
            >
              <div className="relative h-32">
                <img
                  src={property.images?.[0] || 'https://via.placeholder.com/200'}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <button 
                  className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle bookmark
                  }}
                >
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-gray-800 text-sm mb-1 truncate">
                  {property.title}
                </h3>
                <p className="text-xs text-gray-500 mb-2 flex items-center">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {property.location}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-blue-600 font-bold text-sm">
                    ${property.price?.toLocaleString()}
                  </p>
                  <div className="flex gap-2 text-xs text-gray-600">
                    <span>🛏️ {property.bedrooms}</span>
                    <span>🚿 {property.bathrooms}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Browse by Category</h3>
          <div className="grid grid-cols-4 gap-3">
            {['House', 'Apartment', 'Villa', 'Condo'].map((category) => (
              <button
                key={category}
                className="bg-white p-4 rounded-xl shadow-md active:scale-95 transition-transform"
              >
                <div className="text-2xl mb-1">🏠</div>
                <p className="text-xs font-semibold text-gray-700">{category}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;