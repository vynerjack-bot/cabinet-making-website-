export default function CabinetMakingWebsite() {
  const testimonials = [
    {
      name: 'Michael R.',
      text: 'Outstanding craftsmanship and attention to detail. Highly recommend.'
    },
    {
      name: 'Sarah T.',
      text: 'Professional service and amazing custom cabinetry for our new kitchen.'
    },
    {
      name: 'David L.',
      text: 'Modern designs, quality materials, and excellent communication.'
    }
  ];
  const projects = [
    {
      title: 'Modern Kitchen Cabinets',
      description: 'Custom built kitchen cabinetry with soft-close drawers and premium finishes.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Luxury Wardrobes',
      description: 'Built-in wardrobes designed for maximum storage and modern styling.',
      image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Bathroom Vanities',
      description: 'High-quality bathroom cabinetry made to suit any home.',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-black via-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-white text-black font-bold text-2xl rounded-2xl px-4 py-2 shadow-lg">
                JV
              </div>
              <h1 className="text-5xl font-bold leading-tight">
                Jack Vyner Cabinet Making
              </h1>
            </div>
            <p className="text-lg text-gray-300 mb-6">
              Professional custom cabinetry solutions for kitchens, wardrobes, bathrooms, and more.
            </p>
            <a
              href="#contact"
              className="inline-block bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:bg-gray-200 transition"
            >
              Contact Us
            </a>
          </div>

          <img
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
            alt="Cabinet Making"
            className="rounded-3xl shadow-2xl object-cover h-[400px] w-full"
          />
        </div>
      </header>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-white rounded-3xl shadow-lg p-10">
          <h2 className="text-4xl font-bold mb-6">About</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Welcome to Jack Vyner Cabinet Making. We specialise in creating high-quality custom cabinetry designed to suit modern homes and businesses. From kitchens to wardrobes and storage solutions, every project is crafted with precision and attention to detail.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14">Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Kitchen Cabinets',
                text: 'Custom kitchens built to match your style and space.'
              },
              {
                title: 'Wardrobes',
                text: 'Functional built-in wardrobes with modern finishes.'
              },
              {
                title: 'Storage Solutions',
                text: 'Smart cabinetry for offices, laundries, and living spaces.'
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-3xl p-8 shadow hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-gray-700">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-center mb-10">
          <div className="bg-black text-white px-6 py-3 rounded-full shadow-lg text-lg font-semibold animate-pulse">
            Premium Cabinetry • Custom Built • Australian Made
          </div>
        </div>
        <h2 className="text-4xl font-bold text-center mb-14">Recent Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                <p className="text-gray-700">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {{/* Testimonials */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14">Client Reviews</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((review, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition"
              >
                <div className="text-4xl mb-4">★★★★★</div>
                <p className="text-gray-700 mb-6">“{review.text}”</p>
                <h3 className="font-bold text-xl">{review.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-black text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-10">Career Earnings</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-900 rounded-3xl p-10">
              <h3 className="text-3xl font-semibold mb-4">Apprentice Cabinet Maker</h3>
              <p className="text-5xl font-bold mb-4">$45K+</p>
              <p className="text-gray-300">Average yearly salary for a beginner apprentice in Australia.</p>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10">
              <h3 className="text-3xl font-semibold mb-4">Qualified Tradesman</h3>
              <p className="text-5xl font-bold mb-4">$80K+</p>
              <p className="text-gray-300">Average yearly salary for experienced cabinet makers and joiners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* School Section */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
          <h2 className="text-4xl font-bold mb-4">Education</h2>
          <p className="text-lg text-gray-700">
            Student at Wodonga Senior Secondary College — Year 11
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gray-100 rounded-3xl p-10 shadow-lg">
            <h2 className="text-4xl font-bold mb-8 text-center">Contact</h2>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full p-4 rounded-2xl border border-gray-300"
                />

                <select className="w-full p-4 rounded-2xl border border-gray-300">
                  <option>Select Service</option>
                  <option>Kitchen Cabinets</option>
                  <option>Wardrobes</option>
                  <option>Storage Solutions</option>
                  <option>Bathroom Vanities</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-2xl border border-gray-300"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-2xl border border-gray-300"
              />

              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full p-4 rounded-2xl border border-gray-300"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-2xl font-semibold hover:bg-gray-800 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-12 text-center">
        <div className="mb-4 flex justify-center gap-6 text-white text-lg">
          <a href="#" className="hover:text-gray-300 transition">Instagram</a>
          <a href="#" className="hover:text-gray-300 transition">Facebook</a>
          <a href="#" className="hover:text-gray-300 transition">TikTok</a>
        </div>
        <p>© 2026 Jack Vyner Cabinet Making. All rights reserved.</p>
      </footer>
    </div>
  );
}
