import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-gray-900">
              🍽️ Elite Restaurant
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === '/' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-gray-700 hover:text-primary-500'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/menu" 
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === '/menu' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-gray-700 hover:text-primary-500'
              }`}
            >
              Menu
            </Link>
            <Link 
              to="/about" 
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === '/about' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-gray-700 hover:text-primary-500'
              }`}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === '/contact' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-gray-700 hover:text-primary-500'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
