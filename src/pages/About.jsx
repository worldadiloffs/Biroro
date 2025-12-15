export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About Biroro</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Crafting premium men's clothing with passion, sustainability, and timeless style
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4">
                Founded with a vision to redefine men's fashion, Biroro emerged from a simple belief: 
                clothing should be both beautiful and responsible. We started as a small team 
                of passionate designers and artisans who were tired of fast fashion's impact 
                on our planet.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Today, we're proud to offer a focused collection of men's essentials - shirts, shorts, and socks - 
                that combines premium quality materials with sustainable practices. Every piece in our collection 
                is carefully crafted to ensure it not only looks exceptional but also stands the test of time.
              </p>
              <p className="text-lg text-gray-700">
                We believe that true style isn't about following trends—it's about expressing 
                your authentic self. That's why our designs focus on timeless elegance that 
                transcends seasons and fashion cycles.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
              <span className="text-gray-400 text-lg">Company Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We're committed to reducing our environmental footprint through sustainable 
                materials, ethical production, and responsible business practices.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold mb-3">Quality</h3>
              <p className="text-gray-600">
                Every garment is designed and manufactured with meticulous attention to detail, 
                ensuring premium quality that lasts for years.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">💝</div>
              <h3 className="text-xl font-semibold mb-3">Customer Care</h3>
              <p className="text-gray-600">
                Your satisfaction is our priority. We're dedicated to providing exceptional 
                service and building lasting relationships with our customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The creative minds behind Biroro
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Creative Director', desc: 'Visionary designer with 15+ years in fashion' },
              { name: 'Michael Chen', role: 'Head of Production', desc: 'Expert in sustainable manufacturing practices' },
              { name: 'Emily Rodriguez', role: 'Quality Assurance', desc: 'Ensuring every piece meets our high standards' },
            ].map((member, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-gray-200 rounded-full w-48 h-48 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-gray-400 text-4xl">👤</span>
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Our Mission</h2>
          <p className="text-xl text-primary-100 leading-relaxed">
            "To create beautiful, sustainable clothing that empowers individuals to express 
            their authentic selves while making a positive impact on our planet. We believe 
            fashion should be both inspiring and responsible—a celebration of style that 
            doesn't compromise our values or the world we live in."
          </p>
        </div>
      </section>
    </div>
  )
}

