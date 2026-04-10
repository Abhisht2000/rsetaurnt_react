const About = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Our Story
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Established in 1985, Elite Restaurant has been the pinnacle of fine dining for nearly four decades. 
              Our commitment to culinary excellence has earned us three Michelin stars and countless awards.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="text-center p-6 bg-gray-50 rounded-2xl">
                <div className="text-4xl mb-4">⭐⭐⭐</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">3 Michelin Stars</h3>
                <p className="text-gray-600">Consecutively awarded for 15 years</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-2xl">
                <div className="text-4xl mb-4">👨‍🍳×6</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">World-Class Chefs</h3>
                <p className="text-gray-600">6 master chefs leading our kitchen</p>
              </div>
            </div>
            <a 
              href="/menu" 
              className="inline-block bg-primary-500 text-white px-12 py-4 rounded-full text-xl font-semibold hover:bg-primary-600 transition-all"
            >
              Reserve a Table
            </a>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&h=800&fit=crop"
                alt="Restaurant interior"
                className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
