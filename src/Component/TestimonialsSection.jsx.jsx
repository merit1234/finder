export default function TestimonialsSection() {
  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          What Our Clients Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Testimonial Card */}
          {[
            {
              name: "Sarah Johnson",
              feedback:
                "RealtyFinder made finding my first rental so simple and stress-free. Highly recommend!",
              img: "/assets/user1.jpg",
            },
            {
              name: "Michael Lee",
              feedback:
                "I found my dream apartment within a week thanks to the amazing search filters.",
              img: "/assets/user2.jpg",
            },
            {
              name: "Linda Carter",
              feedback:
                "Professional service and excellent support throughout the entire process.",
              img: "/assets/user3.jpg",
            },
          ].map((testimonial, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={testimonial.img}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
              />
              <p className="text-gray-600 mb-4">{testimonial.feedback}</p>
              <h4 className="font-semibold">{testimonial.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
