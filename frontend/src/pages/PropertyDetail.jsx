import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ARViewer from '../components/ARViewer';
import { propertyAPI } from '../services/api';

function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!token) {
      navigate('/login');
      return;
    }
    const fetchProperty = async () => {
      try {
        const response = await propertyAPI.getById(id);
        setProperty(response.data);
      } catch (error) {
        console.error('Error fetching property:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id, token, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-2xl text-gray-600">Property not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8 max-w-6xl">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{property.title}</h1>
          <p className="text-3xl font-bold text-blue-600 mb-2">
            ${property.price.toLocaleString()}
          </p>
          <p className="text-xl text-gray-600 mb-8">📍 {property.location}</p>
          
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">3D View</h2>
            <ARViewer modelUrl={property.modelUrl} />
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed">{property.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 p-6 rounded-xl">
            <div className="text-center">
              <p className="text-gray-600 mb-2">Bedrooms</p>
              <p className="text-3xl font-bold text-gray-800">🛏️ {property.bedrooms}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 mb-2">Bathrooms</p>
              <p className="text-3xl font-bold text-gray-800">🚿 {property.bathrooms}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 mb-2">Area</p>
              <p className="text-3xl font-bold text-gray-800">📐 {property.area} sqft</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetail;