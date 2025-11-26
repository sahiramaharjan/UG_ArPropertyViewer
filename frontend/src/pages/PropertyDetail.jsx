import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { propertyAPI } from '../services/api';

function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await propertyAPI.getById(id);
        setProperty(response.data);
        
        // Check if property is in favorites
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setIsFavorite(favorites.includes(id));
      } catch (error) {
        console.error('Error fetching property:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (isFavorite) {
      const updated = favorites.filter(fav => fav !== id);
      localStorage.setItem('favorites', JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      favorites.push(id);
      localStorage.setItem('favorites', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-xl text-gray-600 mb-4">Property not found</p>
        <button
          onClick={() => navigate('/home')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  const images = property.images || ['https://via.placeholder.com/400'];

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Image Carousel */}
      <div className="relative h-80 bg-gray-200">
        <img
          src={images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg"
        >
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-6 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg"
        >
          <svg 
            className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-800'}`}
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Image Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex ? 'bg-white w-6' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
            >
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentImageIndex((currentImageIndex + 1) % images.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
            >
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Price */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{property.title}</h1>
            <p className="text-gray-600 flex items-center">
              <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {property.location}
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-blue-600">${property.price?.toLocaleString()}</p>
          </div>
        </div>

        {/* Property Details */}
        <div className="bg-gray-50 rounded-2xl p-5 mb-6">
          <h3 className="font-bold text-gray-800 mb-4">Property Details</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="bg-white rounded-xl p-4 mb-2">
                <span className="text-3xl">🛏️</span>
              </div>
              <p className="text-sm text-gray-600">Bedrooms</p>
              <p className="font-bold text-gray-800">{property.bedrooms}</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-xl p-4 mb-2">
                <span className="text-3xl">🚿</span>
              </div>
              <p className="text-sm text-gray-600">Bathrooms</p>
              <p className="font-bold text-gray-800">{property.bathrooms}</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-xl p-4 mb-2">
                <span className="text-3xl">📐</span>
              </div>
              <p className="text-sm text-gray-600">Area</p>
              <p className="font-bold text-gray-800">{property.area} sqft</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-800 mb-3">Description</h3>
          <p className="text-gray-600 leading-relaxed">{property.description}</p>
        </div>

        {/* 3D View Button */}
        {property.modelUrl && (
          <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-semibold mb-4 shadow-lg active:scale-95 transition-transform">
            View in AR
          </button>
        )}

        {/* Contact Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-blue-600 text-white py-4 rounded-2xl font-semibold shadow-lg active:scale-95 transition-transform">
            Call Agent
          </button>
          <button className="bg-gray-100 text-gray-800 py-4 rounded-2xl font-semibold shadow-lg active:scale-95 transition-transform">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetail;