import { useState } from 'react'

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'shirt', name: 'Shirts' },
    { id: 'shorts', name: 'Shorts' },
    { id: 'socks', name: 'Socks' },
  ]

  const products = [
    {
      id: 1,
      name: 'Classic White Shirt',
      category: 'shirt',
      description: 'Premium cotton button-down shirt',
    },
    {
      id: 2,
      name: 'Navy Blue Shirt',
      category: 'shirt',
      description: 'Elegant navy blue dress shirt',
    },
    {
      id: 3,
      name: 'Casual Polo Shirt',
      category: 'shirt',
      description: 'Comfortable polo shirt for everyday wear',
    },
    {
      id: 4,
      name: 'Athletic Shorts',
      category: 'shorts',
      description: 'Performance shorts for active lifestyle',
    },
    {
      id: 5,
      name: 'Cargo Shorts',
      category: 'shorts',
      description: 'Functional cargo shorts with multiple pockets',
    },
    {
      id: 6,
      name: 'Chino Shorts',
      category: 'shorts',
      description: 'Classic chino shorts for casual occasions',
    },
    {
      id: 7,
      name: 'Ankle Socks',
      category: 'socks',
      description: 'Comfortable ankle socks in various colors',
    },
    {
      id: 8,
      name: 'Crew Socks',
      category: 'socks',
      description: 'Classic crew length socks for daily wear',
    },
    {
      id: 9,
      name: 'Athletic Socks',
      category: 'socks',
      description: 'Performance socks with moisture-wicking technology',
    },
  ]

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Products</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover our premium collection of men's clothing - shirts, shorts, and socks
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No products found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <span className="text-gray-400 text-sm">Product Image</span>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="inline-block px-2 py-1 text-xs font-semibold text-primary-600 bg-primary-100 rounded">
                        {categories.find(c => c.id === product.category)?.name}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                    <p className="text-gray-600">{product.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">🚚</div>
              <h4 className="font-semibold mb-1">Free Shipping</h4>
              <p className="text-sm text-gray-600">On orders over $100</p>
            </div>
            <div>
              <div className="text-3xl mb-2">↩️</div>
              <h4 className="font-semibold mb-1">Easy Returns</h4>
              <p className="text-sm text-gray-600">30-day return policy</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🔒</div>
              <h4 className="font-semibold mb-1">Secure Payment</h4>
              <p className="text-sm text-gray-600">Safe and encrypted</p>
            </div>
            <div>
              <div className="text-3xl mb-2">💬</div>
              <h4 className="font-semibold mb-1">24/7 Support</h4>
              <p className="text-sm text-gray-600">Always here to help</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

