const MenuItem = ({ item }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <img 
        src={item.image} 
        alt={item.name}
        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.name}</h3>
        <p className="text-gray-600 mb-4">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-3xl font-bold text-primary-500">${item.price}</span>
          <button className="bg-accent text-white px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default MenuItem
