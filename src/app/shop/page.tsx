"use client";
import { useState } from "react";
import Image from "next/image";
import Navbar from "../components/navbar";
import { useCart } from "../components/cartcontext";
import Footer from "../components/footer";

export default function Shop() {
  const allProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 59.99,
      category: "Electronics",
      image: "/image/headphones.jpg",
    },
    {
      id: 2,
      name: "Smartwatch Pro X",
      price: 129.99,
      category: "Electronics",
      image: "/image/smartwatch.jpg",
    },
    {
      id: 3,
      name: "Gaming Laptop",
      price: 899.99,
      category: "Electronics",
      image: "/image/laptop.jpg",
    },
    {
      id: 4,
      name: "Casual T-Shirt",
      price: 19.99,
      category: "Clothing",
      image: "/image/tshirt.jpg",
    },
    {
      id: 5,
      name: "Leather Jacket",
      price: 149.99,
      category: "Clothing",
      image: "/image/jacket.png",
    },
    {
      id: 6,
      name: "Running Shoes",
      price: 89.99,
      category: "Clothing",
      image: "/image/shoe.jpg",
    },
    {
      id: 7,
      name: "Backpack",
      price: 39.99,
      category: "Accessories",
      image: "/image/backpack.jpg",
    },
    {
      id: 8,
      name: "Sunglasses",
      price: 29.99,
      category: "Accessories",
      image: "/image/sunglasses.jpg",
    },
    {
      id: 9,
      name: "Bluetooth Speaker",
      price: 49.99,
      category: "Electronics",
      image: "/image/speaker.jpg",
    },
    {
      id: 10,
      name: "Formal Watch",
      price: 199.99,
      category: "Accessories",
      image: "/image/watch.jpg",
    },
    {
      id: 11,
      name: "Jeans Pants",
      price: 59.99,
      category: "Clothing",
      image: "/image/jeans.jpg",
    },
    {
      id: 12,
      name: "Wireless Mouse",
      price: 25.99,
      category: "Electronics",
      image: "/image/mouse.jpg",
    },
  ];

  const { addToCart } = useCart();
  const [addedMessage, setAddedMessage] = useState<string | null>(null);

  const handleAddToCart = (product: any) => {
    addToCart(product);
    setAddedMessage(`${product.name} added to cart ✅`);

    // hide after 2 seconds
    setTimeout(() => setAddedMessage(null), 2000);
  };

  return (
    <div className="bg-gray-300 min-h-screen">
      <Navbar />

      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-10 text-gray-700">
            Our Products
          </h2>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {allProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition flex flex-col"
              >
                {/* Image */}
                <div className="flex justify-center items-center h-56 mb-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={220}
                    height={220}
                    className="object-contain max-h-full"
                  />
                </div>

                {/* Info */}
                <h3 className="text-lg font-semibold text-gray-700">
                  {product.name}
                </h3>
                <p className="text-md text-gray-700 mb-4">
                  ${product.price.toFixed(2)}
                </p>

                {/* Add to Cart */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className="bg-blue-900 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition mt-auto"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          {/* Success Message*/}
          {addedMessage && (
            <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
              {addedMessage}
            </div>
          )}
        </div>
      </section>
      <div>
        <Footer/>
      </div>
    </div>
  );
}
