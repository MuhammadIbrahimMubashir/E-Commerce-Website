import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <div>
      <header className="text-gray-600 body-font">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
            <Image
              src="/image/logo.png"
              alt="Logo"
              width={40} 
              height={40}
              className="rounded-full"
            />
            <span className="ml-3 text-xl">MY Store</span>
          </a>
          <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center space-x-6">
            <Link
              href="/"
              className="hover:text-white hover:underline underline-offset-4 transition"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="hover:text-white hover:underline underline-offset-4 transition"
            >
              Shop
            </Link>
            <Link
              href="/contact"
              className="hover:text-white hover:underline underline-offset-4 transition"
            >
              Contact
            </Link>
            <Link
              href="/cart"
              className="hover:text-white hover:underline underline-offset-4 transition"
            >
              Cart
            </Link>
          </nav>
        </div>
      </header>
    </div>
  );
}
