import Image from "next/image";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import FeaturedProducts from "./components/featuredproducts";
import Footer from "./components/footer";


export default function Home() {
  return (
    <div className="bg-gray-300 min-h-screen max-w-screen">
      <div>
        <Navbar />
      </div>
      <div>
        <Hero/>
      </div>
      <div>
        <FeaturedProducts/>
      </div>
      <div>
        <Footer/>
      </div>
    </div>
  );
}
