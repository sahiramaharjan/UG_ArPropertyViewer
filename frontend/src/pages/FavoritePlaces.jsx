import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyAPI } from '../services/api';

function FavoritePlaces() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]');
        
        if (favoriteIds.length === 0) {
          setLoading(false);
          return;
        }

        const response = await propertyAPI.getAll();
        const favoriteProperties = response.data.filter(property => 
          favoriteIds.includes(property._id)
        );
        
        setFavorites(favoriteProperties);
      } catch (error) {
        console.error('Error fetching favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  const removeFavorite = (id) => {
    const favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]');
    const updated = favoriteIds.filter(fav => fav !== id);
    localStorage.setItem('favorites', JSON.stringify(updated));
    setFavorites(favorites.filter(fav => fav._id !== id));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 pt-8 pb-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-800">Favorite Places</h1>
        <p className="text-gray-600 mt-1">{favorites.length} properties saved</p>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="bg-gray-100 rounded-full p-8 mb-6">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Favorites Yet</h3>
            <p className="text-gray-600 text-center mb-6">Start adding properties to your favorites</p>
            <button
              onClick={() => navigate('/home')}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Browse Properties
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {favorites.map((property) => (
              <div
                key={property._id}
                className="bg-white rounded-2xl shadow-md overflow-hidden flex"
              >
                <img
                  src={property.images?.[0] || 'https://via.placeholder.com/200'}
                  alt={property.title}
                  className="w-32 h-32 object-cover"
                  onClick={() => navigate(`/property/${property._id}`)}
                />
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div onClick={() => navigate(`/property/${property._id}`)}>
                    <h3 className="font-bold text-gray-800 mb-1">{property.title}</h3>
                    <p className="text-xs text-gray-600 mb-2 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {property.location}
                    </p>
                    <p className="text-blue-600 font-bold">${property.price?.toLocaleString()}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFavorite(property._id);
                    }}
                    className="self-end mt-2 text-red-500 text-sm font-semibold"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritePlaces;