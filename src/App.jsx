export default function LuxuryHotelWebsite() {
  const rooms = [
    {
      title: 'Deluxe Mountain View',
      price: '₹7,999/night',
      image:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop',
    },
    {
      title: 'Premium Suite',
      price: '₹11,999/night',
      image:
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1400&auto=format&fit=crop',
    },
    {
      title: 'Luxury Family Room',
      price: '₹14,999/night',
      image:
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1400&auto=format&fit=crop',
    },
  ];

  const gallery = [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1400&auto=format&fit=crop',
  ];

  return (
    <div className="bg-white text-gray-800 font-sans">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-white tracking-wide">
            Himalayan Stay
          </h1>

          <nav className="hidden md:flex gap-8 text-white font-medium">
            <a href="#home" className="hover:text-yellow-400 transition">
              Home
            </a>
            <a href="#rooms" className="hover:text-yellow-400 transition">
              Rooms
            </a>
            <a href="#about" className="hover:text-yellow-400 transition">
              About
            </a>
            <a href="#gallery" className="hover:text-yellow-400 transition">
              Gallery
            </a>
            <a href="#contact" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </nav>

          <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 rounded-full font-semibold transition">
            Book Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-center"
      >
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop"
          alt="Hotel"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative z-10 px-6 max-w-4xl">
          <p className="text-yellow-400 uppercase tracking-[6px] mb-4 text-sm md:text-base">
            Luxury Mountain Resort
          </p>

          <h2 className="text-4xl md:text-7xl font-bold text-white leading-tight mb-6">
            Experience Comfort
            <br />
            In The Heart Of Nature
          </h2>

          <p className="text-gray-200 text-lg md:text-xl mb-8">
            Premium stay experience with breathtaking Himalayan views,
            luxurious rooms, and world-class hospitality.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-4 rounded-full font-semibold text-lg transition">
              Explore Rooms
            </button>

            <button className="border border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-full font-semibold text-lg transition">
              View Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="relative z-20 -mt-20 px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Check In
            </label>
            <input
              type="date"
              className="w-full border rounded-xl px-4 py-3 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Check Out
            </label>
            <input
              type="date"
              className="w-full border rounded-xl px-4 py-3 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Guests
            </label>
            <select className="w-full border rounded-xl px-4 py-3 outline-none">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>Family</option>
            </select>
          </div>

          <div className="flex items-end">
            <button className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-900 transition font-semibold">
              Check Availability
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1400&auto=format&fit=crop"
              alt="Hotel Interior"
              className="rounded-3xl shadow-xl"
            />
          </div>

          <div>
            <p className="text-yellow-500 uppercase tracking-[4px] mb-3 font-semibold">
              About Us
            </p>

            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              A Luxury Retreat
              <br />
              Designed For Relaxation
            </h3>

            <p className="text-gray-600 leading-8 mb-6 text-lg">
              Located amidst serene mountains and beautiful landscapes,
              Himalayan Stay offers an unforgettable luxury experience with
              elegant rooms, premium dining, spa services, and adventure
              activities.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-2xl p-5 shadow-md">
                <h4 className="text-3xl font-bold text-yellow-500">50+</h4>
                <p className="text-gray-600 mt-2">Luxury Rooms</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-md">
                <h4 className="text-3xl font-bold text-yellow-500">4.9★</h4>
                <p className="text-gray-600 mt-2">Guest Ratings</p>
              </div>
            </div>

            <button className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-900 transition">
              Discover More
            </button>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-yellow-500 uppercase tracking-[4px] font-semibold mb-3">
              Our Rooms
            </p>

            <h3 className="text-4xl md:text-5xl font-bold">
              Luxury Accommodation
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <div
                key={index}
                className="rounded-3xl overflow-hidden shadow-xl bg-white hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={room.image}
                  alt={room.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-6">
                  <h4 className="text-2xl font-bold mb-3">{room.title}</h4>

                  <p className="text-gray-600 mb-5 leading-7">
                    Spacious luxury room with premium interiors, mountain
                    views, WiFi, breakfast, and modern amenities.
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-yellow-500 font-bold text-xl">
                      {room.price}
                    </span>

                    <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-900 transition">
                      Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-[4px] font-semibold mb-3">
            Amenities
          </p>

          <h3 className="text-4xl md:text-5xl font-bold mb-16">
            Everything You Need
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              'Free WiFi',
              'Restaurant',
              'Spa & Wellness',
              'Room Service',
              'Parking',
              'Mountain View',
              'Airport Pickup',
              'Bonfire Nights',
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/10 rounded-2xl p-8 hover:bg-white/20 transition"
              >
                <h4 className="text-xl font-semibold">{item}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-yellow-500 uppercase tracking-[4px] font-semibold mb-3">
              Gallery
            </p>

            <h3 className="text-4xl md:text-5xl font-bold">
              Explore Our Resort
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {gallery.map((image, index) => (
              <img
                key={index}
                src={image}
                alt="Gallery"
                className="rounded-3xl h-80 w-full object-cover shadow-lg hover:scale-[1.02] transition duration-300"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-[4px] font-semibold mb-3">
            Testimonials
          </p>

          <h3 className="text-4xl md:text-5xl font-bold mb-12">
            What Guests Say
          </h3>

          <div className="bg-gray-50 rounded-3xl p-10 shadow-xl">
            <p className="text-2xl leading-10 text-gray-700 italic mb-8">
              “Absolutely stunning property with breathtaking views and
              exceptional hospitality. One of the best hotel experiences we
              ever had.”
            </p>

            <h4 className="font-bold text-xl">— Priya Sharma</h4>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-24 px-6 bg-[url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center relative"
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative max-w-4xl mx-auto text-center text-white">
          <p className="text-yellow-500 uppercase tracking-[4px] font-semibold mb-3">
            Contact Us
          </p>

          <h3 className="text-4xl md:text-6xl font-bold mb-6">
            Book Your Dream Stay Today
          </h3>

          <p className="text-lg text-gray-200 mb-10 leading-8">
            Experience luxury, nature, and unforgettable hospitality at
            Himalayan Stay Resort.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-600 transition">
              Call Now
            </button>

            <button className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
              WhatsApp Inquiry
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-8 text-center px-6">
        <p>
          © 2026 Himalayan Stay Resort. Designed with React & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}
