export default function InfoSection() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose RealtyFinder?
          </h2>
          <p className="text-gray-600 mb-6">
            We provide a seamless rental experience with verified listings,
            advanced search tools, and dedicated support to help you make the
            right choice.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <span className="text-green-500">✔</span> Verified Listings
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✔</span> Transparent Pricing
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✔</span> Dedicated Support
            </li>
          </ul>
        </div>

        {/* Image */}
        <div>
          <img
            src="/assets/info-section.jpg"
            alt="Info"
            className="w-full rounded-2xl shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
