import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import AdminProperties from '../components/AdminProperties';
import AdminUsers from '../components/AdminUsers';
import AdminStats from '../components/AdminStats';
import AddPropertyForm from '../components/AddPropertyForm';

function AdminDashboard() {
  // const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

useEffect(() => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  
  // Check if user is logged in
  if (!token) {
    window.location.href = '/login';
    return;
  }

  // Check if user is admin
  if (userStr) {
    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      alert('Access denied. Admin only.');
      window.location.href = '/home';
      return;
    }
  } else {
    window.location.href = '/login';
  }
}, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="bg-blue-600 text-white p-3 rounded-lg shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Sidebar */}
      <AdminSidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content */}
      <div className="lg:ml-64 min-h-screen">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'properties' && 'Manage Properties'}
              {activeTab === 'add-property' && 'Add New Property'}
              {activeTab === 'users' && 'Manage Users'}
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-gray-600 text-sm">Welcome, {user.name}</span>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                {user.name?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6">
          {activeTab === 'dashboard' && <AdminStats />}
          {activeTab === 'properties' && <AdminProperties />}
          {activeTab === 'add-property' && <AddPropertyForm />}
          {activeTab === 'users' && <AdminUsers />}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;