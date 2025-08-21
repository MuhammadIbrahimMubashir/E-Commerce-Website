import Footer from "../components/footer";
import Navbar from "../components/navbar";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="bg-gray-300 min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow container mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
          Contact Us
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Have questions or need help? Fill out the form below, and our team
          will get back to you as soon as possible.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form className="bg-white shadow-lg rounded-2xl p-8 space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                placeholder="Write your message..."
                rows={5}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>
            </div>

            <Link href="/">
              <button
                type="button"
                className="w-full bg-blue-900 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </Link>
          </form>

          {/* Contact Info */}
          <div className="flex flex-col justify-center bg-white shadow-lg rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-4">
              You can also reach us through the following ways:
            </p>

            <ul className="space-y-4 text-gray-700">
              <li>
                📍 <span className="font-medium">Address:</span> 123 Main
                Street, Karachi, Pakistan
              </li>
              <li>
                📞 <span className="font-medium">Phone:</span> +92 300 1234567
              </li>
              <li>
                ✉️ <span className="font-medium">Email:</span>{" "}
                support@mystore.com
              </li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
