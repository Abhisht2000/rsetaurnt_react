const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-primary-900 to-accent text-white py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-2xl">
          Welcome to <span className="text-accent">Elite</span>
          <br />
          Restaurant
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-90 drop-shadow-lg">
          Experience culinary excellence with our premium dishes prepared by world-class chefs.
        </p>
        <a 
          href="/menu" 
          className="inline-block bg-accent text-primary-900 px-12 py-4 rounded-full text-xl font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-2xl"
        >
          View Our Menu
        </a>
      </div>
    </section>
  )
}

export default Hero
