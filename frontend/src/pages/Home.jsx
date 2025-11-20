import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyList from '../components/PropertyList';
import LoginPromptModal from '../components/LoginPromptModal';
import { propertyAPI } from '../services/api';

function Home() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await propertyAPI.getAll();
        // Show only first 6 properties on home page
        setProperties(response.data.slice(0, 6));
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const handleAuthRequired = () => {
    setShowLoginModal(true);
  };

  const handleExploreClick = () => {
    if (!token) {
      setShowLoginModal(true);
    } else {
      navigate('/properties');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Login Prompt Modal */}
      <LoginPromptModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
      />

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-12 sm:py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Explore Properties in{' '}
            <span className="text-blue-600">Augmented Reality</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the future of property viewing with our cutting-edge AR technology. 
            View properties in 3D before you visit.
          </p>
          
          {token ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/properties')}
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-4 rounded-lg shadow-lg transform transition hover:scale-105"
              >
                Browse All Properties
              </button>
              <button
                onClick={() => navigate('/properties')}
                className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 text-lg px-8 py-4 rounded-lg shadow-lg transform transition hover:scale-105"
              >
                View in AR
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/login')}
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-4 rounded-lg shadow-lg transform transition hover:scale-105"
              >
                Get Started
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 text-lg px-8 py-4 rounded-lg shadow-lg transform transition hover:scale-105"
              >
                Sign Up Free
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose AR Property Viewer?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏠</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">3D Property Tours</h3>
              <p className="text-gray-600">
                View properties in stunning 3D from the comfort of your home
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📱</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">AR Experience</h3>
              <p className="text-gray-600">
                Use your phone to place properties in your space using AR
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Save Time</h3>
              <p className="text-gray-600">
                Filter and explore properties faster than ever before
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            {token ? 'Featured Properties' : 'Preview Our Properties'}
          </h2>
          {!loading && properties.length > 0 && (
            <button
              onClick={handleExploreClick}
              className="text-blue-600 hover:text-blue-700 font-semibold text-lg flex items-center gap-2"
            >
              View All
              <span>→</span>
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
          </div>
        ) : (
          <>
            <PropertyList 
              properties={properties} 
              requireAuth={!token}
              onAuthRequired={handleAuthRequired}
            />
            
            {!token && properties.length > 0 && (
              <div className="text-center mt-12">
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-8 max-w-2xl mx-auto">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Want to see more?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Login to explore full property details and experience AR features
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={() => navigate('/login')}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition"
                    >
                      Login Now
                    </button>
                    <button
                      onClick={() => navigate('/signup')}
                      className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 font-semibold px-8 py-3 rounded-lg transition"
                    >
                      Create Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* CTA Section */}
      {!token && (
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Find Your Dream Property?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Join thousands of users exploring properties in AR
            </p>
            <button
              onClick={() => navigate('/signup')}
              className="bg-white hover:bg-gray-100 text-blue-600 font-bold text-lg px-10 py-4 rounded-lg shadow-lg transform transition hover:scale-105"
            >
              Get Started for Free
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;