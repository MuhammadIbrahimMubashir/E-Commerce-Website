"use client";
import Navbar from "../components/navbar";
import { useCart } from "../components/cartcontext";
import Image from "next/image";
import Footer from "../components/footer";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="bg-gray-300 min-h-screen max-w-screen">
      <Navbar />
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-10 text-gray-700">
            Your Cart
          </h2>

          {cart.length === 0 ? (
            <p className="text-center text-gray-700 text-lg">
              Your cart is empty.
            </p>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-white p-4 rounded-xl shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700">
                        {item.name}
                      </h3>
                      <p className="text-gray-700">
                        ${item.price.toFixed(2)} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-500"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="flex justify-between items-center mt-8 text-gray-700 text-xl font-semibold">
                <p>Total: ${total.toFixed(2)}</p>
                <button
                  onClick={clearCart}
                  className="bg-blue-900 text-white px-6 py-2 rounded-xl hover:bg-blue-700"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer/>
    </div>
  );
}
