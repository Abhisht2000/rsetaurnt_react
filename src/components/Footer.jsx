const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">🍽️ Elite Restaurant</h3>
            <p className="text-gray-400 mb-4">
              Experience the pinnacle of fine dining with our exquisite cuisine and exceptional service.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/menu" className="hover:text-white transition-colors">Menu</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 123 Gourmet Street, Food City</li>
              <li>📞 (555) 123-4567</li>
              <li>✉️ info@eliterestaurant.com</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Hours</h4>
            <p className="text-gray-400 mb-2">Monday - Friday: 11AM - 11PM</p>
            <p className="text-gray-400 mb-2">Saturday - Sunday: 10AM - 12AM</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Elite Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
