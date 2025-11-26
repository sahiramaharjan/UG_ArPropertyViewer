import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyAPI } from '../services/api';

function Search() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    minArea: '',
    maxArea: ''
  });

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await propertyAPI.getAll();
        setProperties(response.data);
        setFilteredProperties(response.data);
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  useEffect(() => {
    let results = properties;

    // Search by location or title
    if (searchTerm) {
      results = results.filter(property =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by price
    if (filters.minPrice) {
      results = results.filter(property => property.price >= Number(filters.minPrice));
    }
    if (filters.maxPrice) {
      results = results.filter(property => property.price <= Number(filters.maxPrice));
    }

    // Filter by bedrooms
    if (filters.bedrooms) {
      results = results.filter(property => property.bedrooms >= Number(filters.bedrooms));
    }

    // Filter by area
    if (filters.minArea) {
      results = results.filter(property => property.area >= Number(filters.minArea));
    }
    if (filters.maxArea) {
      results = results.filter(property => property.area <= Number(filters.maxArea));
    }

    setFilteredProperties(results);
  }, [searchTerm, filters, properties]);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      minArea: '',
      maxArea: ''
    });
    setSearchTerm('');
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
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Search Properties</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by location or property name..."
            className="w-full py-3 px-5 pr-12 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
          />
          <svg 
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white px-6 py-4 shadow-sm mb-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-gray-800">Filters</h3>
          <button
            onClick={clearFilters}
            className="text-blue-600 text-sm font-semibold"
          >
            Clear All
          </button>
        </div>

        <div className="space-y-3">
          {/* Price Range */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Price Range</label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                placeholder="Min Price"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
              />
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                placeholder="Max Price"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
              />
            </div>
          </div>

          {/* Bedrooms */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Minimum Bedrooms</label>
            <select
              value={filters.bedrooms}
              onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
            >
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="5">5+</option>
            </select>
          </div>

          {/* Area Range */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Area (sqft)</label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                value={filters.minArea}
                onChange={(e) => handleFilterChange('minArea', e.target.value)}
                placeholder="Min Area"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
              />
              <input
                type="number"
                value={filters.maxArea}
                onChange={(e) => handleFilterChange('maxArea', e.target.value)}
                placeholder="Max Area"
                className="px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="px-6 py-4">
        <p className="text-gray-600 mb-4">
          {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
        </p>

        {filteredProperties.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="bg-gray-100 rounded-full p-8 mb-6">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Properties Found</h3>
            <p className="text-gray-600 text-center mb-6">Try adjusting your filters</p>
            <button
              onClick={clearFilters}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredProperties.map((property) => (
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
                      <span>📐 {property.area}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;