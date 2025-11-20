import { useState, useEffect } from 'react';
import PropertyList from '../components/PropertyList';
import { propertyAPI } from '../services/api';

function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    <div className="container mx-auto py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Available Properties
      </h1>
      {properties.length === 0 ? (
        <p className="text-center text-gray-600 text-xl">No properties available</p>
      ) : (
        <PropertyList properties={properties} />
      )}
    </div>
  );
}

export default Properties;