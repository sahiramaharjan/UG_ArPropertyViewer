import { useNavigate } from 'react-router-dom';

function PropertyCard({ property, requireAuth = false, onAuthRequired }) {
  const navigate = useNavigate();
  const token = localStorage.getItem('token')

  const handleClick = () =>{
    if (requireAuth && !token){
      onAuthRequired();
    } else {
      navigate(`/property/${property._id}`)
    }
  }

  return (
    <div 
      onClick={handleClick}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-2xl"
    >
      {/* Lock Badge for non-authenticated users */}
      {requireAuth && !token && (
        <div className="absolute top-3 right-3 bg-blue-600 text-white p-2 rounded-full z-10 shadow-lg">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
      )}
      <img 
        src={property.images[0]} 
        alt={property.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{property.title}</h3>
        <p className="text-gray-600 mb-3">{property.location}</p>
        <p className="text-2xl font-bold text-blue-600 mb-4">
          ${property.price.toLocaleString()}
        </p>
        <div className="flex gap-4 text-gray-700">
          <span className="flex items-center gap-1">
            📐 {property.area} sqft
          </span>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;