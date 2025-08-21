import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-900 to-indigo-800 text-white">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6 py-16">
        
        {/* Left Side - Text */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Flat <span className="text-yellow-400">20% Off</span> on Electronics
          </h1>
          <p className="text-lg mb-6">
            Grab the latest gadgets and accessories at unbeatable prices!
          </p>
          <button className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 transition">
            Shop Now
          </button>
        </div>

        {/* Right Side - Image */}
        <div className="flex-1 mt-10 md:mt-0">
          <Image
            src="/image/hero-banner.jpg" 
            alt="Electronics Sale"
            width={500}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
