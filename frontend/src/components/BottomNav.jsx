import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

function BottomNav() {
  const location = useLocation();
  const [auth, setAuth] = useState({ user: null, token: null });

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    let parsedUser = null;
    if (storedUser) {
      try {
        parsedUser = JSON.parse(storedUser);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
    
    setAuth({
      token: storedToken,
      user: parsedUser
    });
  }, []);

  const isActive = (path) => location.pathname === path;

  // Don't show on admin or auth pages
  if (location.pathname.startsWith('/admin') || 
      location.pathname === '/login' || 
      location.pathname === '/signup') {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex justify-around items-center py-3">
          
          {/* Home */}
          <Link to="/home" className="flex flex-col items-center justify-center group">
            <div className={`w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 ${isActive('/home') ? 'bg-blue-500 shadow-lg scale-110' : 'bg-gray-100 group-hover:bg-gray-200'}`}>
              <svg className={`w-6 h-6 transition-colors ${isActive('/home') ? 'text-white' : 'text-gray-600 group-hover:text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className={`text-xs mt-1 font-medium ${isActive('/home') ? 'text-blue-500' : 'text-gray-600'}`}>Home</span>
          </Link>

          {/* Favorites */}
          <Link to="/favorites" className="flex flex-col items-center justify-center group">
            <div className={`w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 ${isActive('/favorites') ? 'bg-blue-500 shadow-lg scale-110' : 'bg-gray-100 group-hover:bg-gray-200'}`}>
              <svg className={`w-6 h-6 transition-colors ${isActive('/favorites') ? 'text-white' : 'text-gray-600 group-hover:text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <span className={`text-xs mt-1 font-medium ${isActive('/favorites') ? 'text-blue-500' : 'text-gray-600'}`}>Favorites</span>
          </Link>

          {/* Search (Center) */}
          <Link to="/search" className="flex flex-col items-center justify-center -mt-6">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </Link>

          {/* Notifications */}
          <Link to="/notifications" className="flex flex-col items-center justify-center group relative">
            <div className={`w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 ${isActive('/notifications') ? 'bg-blue-500 shadow-lg scale-110' : 'bg-gray-100 group-hover:bg-gray-200'}`}>
              <svg className={`w-6 h-6 transition-colors ${isActive('/notifications') ? 'text-white' : 'text-gray-600 group-hover:text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">3</span>
            </div>
            <span className={`text-xs mt-1 font-medium ${isActive('/notifications') ? 'text-blue-500' : 'text-gray-600'}`}>Notifications</span>
          </Link>

          {/* Profile */}
          <Link to="/profile" className="flex flex-col items-center justify-center group">
            <div className={`w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 ${isActive('/profile') ? 'bg-blue-500 shadow-lg scale-110' : 'bg-gray-100 group-hover:bg-gray-200'}`}>
              {auth.token && auth.user ? (
                <div className="w-full h-full rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                  {auth.user.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              ) : (
                <svg className={`w-6 h-6 transition-colors ${isActive('/profile') ? 'text-white' : 'text-gray-600 group-hover:text-blue-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              )}
            </div>
            <span className={`text-xs mt-1 font-medium ${isActive('/profile') ? 'text-blue-500' : 'text-gray-600'}`}>Profile</span>
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default BottomNav;