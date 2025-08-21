import Image from "next/image";

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$59.99",
      image: "/image/headphones.jpg",
    },
    {
      id: 2,
      name: "Smartwatch Pro X",
      price: "$129.99",
      image: "/image/smartwatch.jpg",
    },
    {
      id: 3,
      name: "Gaming Laptop",
      price: "$899.99",
      image: "/image/laptop.jpg",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-700">
          Featured Products (Trending)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition flex flex-col"
            >
              {/* Fixed height image container */}
              <div className="flex justify-center items-center h-56 mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={220}
                  height={220}
                  className="object-contain max-h-full"
                />
              </div>

              <h3 className="text-xl font-semibold text-gray-700">
                {product.name}
              </h3>
              <p className="text-lg text-gray-700 mb-4">{product.price}</p>
              <button className="bg-blue-900 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition mt-auto">
                Shop Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
