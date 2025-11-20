import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold hover:text-blue-200 transition">
            AR Property Viewer
          </Link>
          <div className="flex gap-6 items-center">
            <Link to="/" className="hover:text-blue-200 transition">
              Home
            </Link>
            <Link to="/properties" className="hover:text-blue-200 transition">
              Properties
            </Link>
            {token ? (
              <button 
                onClick={handleLogout} 
                className="bg-blue-600 hover:bg-blue-800 px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            ) : (
              <Link 
                to="/login" 
                className="bg-blue-600 hover:bg-blue-800 px-4 py-2 rounded-lg transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;