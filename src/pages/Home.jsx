import Hero from '../components/Hero'

const Home = () => {
  return (
    <>
      <Hero />
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose Elite Restaurant?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what makes us the premier dining destination in the city.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 group">
              <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                🍽️
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium Ingredients</h3>
              <p className="text-lg text-gray-600">
                Only the freshest, locally-sourced ingredients in every dish.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 group">
              <div className="w-20 h-20 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                👨‍🍳
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">World-Class Chefs</h3>
              <p className="text-lg text-gray-600">
                Michelin-starred chefs creating culinary masterpieces.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 group">
              <div className="w-20 h-20 bg-primary-900 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                ⭐
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Fine Dining Experience</h3>
              <p className="text-lg text-gray-600">
                Elegant ambiance and impeccable service in every visit.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
