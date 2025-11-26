import { useState, useEffect } from 'react';
import { propertyAPI } from '../services/api';
import axios from 'axios';

function AdminStats() {
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalUsers: 0,
    recentProperties: [],
    recentUsers: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        
        // Fetch properties
        const propertiesRes = await propertyAPI.getAll();
        
        // Fetch users with token
        const usersRes = await axios.get('http://localhost:5000/api/auth/users', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        setStats({
          totalProperties: propertiesRes.data.length,
          totalUsers: usersRes.data.length,
          recentProperties: propertiesRes.data.slice(0, 5),
          recentUsers: usersRes.data.slice(0, 5)
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Properties */}
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Properties</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalProperties}</p>
            </div>
            <div className="bg-blue-100 p-4 rounded-full">
              <span className="text-4xl">🏠</span>
            </div>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Users</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalUsers}</p>
            </div>
            <div className="bg-green-100 p-4 rounded-full">
              <span className="text-4xl">👥</span>
            </div>
          </div>
        </div>

        {/* Views */}
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Views</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">1,234</p>
            </div>
            <div className="bg-purple-100 p-4 rounded-full">
              <span className="text-4xl">👁️</span>
            </div>
          </div>
        </div>

        {/* AR Views */}
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">AR Views</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">567</p>
            </div>
            <div className="bg-orange-100 p-4 rounded-full">
              <span className="text-4xl">📱</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Properties */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Properties</h3>
          <div className="space-y-3">
            {stats.recentProperties.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No properties yet</p>
            ) : (
              stats.recentProperties.map((property) => (
                <div key={property._id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition">
                  <img 
                    src={property.images?.[0] || 'https://via.placeholder.com/60'} 
                    alt={property.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{property.title}</p>
                    <p className="text-sm text-gray-600">{property.location}</p>
                  </div>
                  <p className="text-blue-600 font-bold">${property.price?.toLocaleString()}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Users</h3>
          <div className="space-y-3">
            {stats.recentUsers.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No users yet</p>
            ) : (
              stats.recentUsers.map((user) => (
                <div key={user._id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{user.name}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.role === 'admin' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {user.role || 'user'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminStats;