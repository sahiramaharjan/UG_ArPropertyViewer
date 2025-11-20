import PropertyCard from './PropertyCard';

function PropertyList({ properties, requireAuth = false, onAuthRequired }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {properties.length === 0 ? (
        <div className="col-span-full text-center py-12">
          <p className="text-gray-500 text-lg">No properties available</p>
        </div>
      ) : (
        properties.map(property => (
          <PropertyCard 
            key={property._id} 
            property={property} 
            requireAuth={requireAuth}
            onAuthRequired={onAuthRequired}
          />
        ))
      )}
    </div>
  );
}

export default PropertyList;