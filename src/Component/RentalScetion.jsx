export default function RentalSection() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Left Image */}
        <div className="w-full">
          <img
            src="/assets/rental-hero.jpg"
            alt="Rental Hero"
            className="w-full rounded-2xl shadow-lg object-cover"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find Your Perfect Rental
          </h2>
          <p className="text-gray-600 mb-6">
            Explore a wide selection of rental properties with flexible options
            to suit your needs. Whether you’re searching for an apartment, a
            condo, or a single-family home, we’ve got you covered.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition">
              Browse Rentals
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-full hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
