import { useNavigate } from 'react-router-dom';

function AdminSidebar({ activeTab, setActiveTab, isOpen, setIsOpen }) {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'properties', name: 'Properties', icon: '🏠' },
    { id: 'add-property', name: 'Add Property', icon: '➕' },
    { id: 'users', name: 'Users', icon: '👥' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href ='/login';
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-blue-900 text-white z-40
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-blue-800">
          <h2 className="text-2xl font-bold">AR Property</h2>
          <p className="text-blue-300 text-sm">Admin Panel</p>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={`
                w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-3
                ${activeTab === item.id 
                  ? 'bg-blue-800 text-white' 
                  : 'text-blue-100 hover:bg-blue-800'
                }
              `}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>

        {/* Bottom Buttons */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-800 space-y-2">
          <button
            onClick={() => navigate('/')}
            className="w-full px-4 py-3 bg-blue-800 hover:bg-blue-700 rounded-lg transition flex items-center gap-3"
          >
            <span className="text-2xl">🏠</span>
            <span>Back to Home</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition flex items-center gap-3"
          >
            <span className="text-2xl">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default AdminSidebar;