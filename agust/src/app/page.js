import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col items-center p-8">
      <header className="w-full flex justify-between items-center py-6 mb-8 border-b">
        <h1 className="text-3xl font-bold text-blue-700">ShopEasy</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          Cart (0)
        </button>
      </header>
      <main className="w-full max-w-4xl">
        <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Sample products */}
          {[1, 2, 3].map((id) => (
            <div
              key={id}
              className="bg-white rounded-lg shadow p-6 flex flex-col items-center"
            >
              <Image
                src="/product.png"
                alt="Product"
                width={120}
                height={120}
                className="mb-4"
              />
              <h3 className="text-lg font-medium mb-2">Product {id}</h3>
              <p className="text-gray-600 mb-4">
                This is a great product for your needs.
              </p>
              <span className="text-blue-700 font-bold mb-2">$19.99</span>
              <button className="mt-auto bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>
      <footer className="mt-12 text-gray-500">
        © 2025 ShopEasy. All rights reserved.
      </footer>
    </div>
  );
}
