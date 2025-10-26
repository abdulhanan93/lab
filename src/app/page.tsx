import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="relative h-screen">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: `url('/chugtai.png')`,
        }}
      />

      {/* Overlay content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white bg-black bg-opacity-60 px-4">
        <h1 className="text-4xl font-bold mb-4">Welcome to Chugtai Lab</h1>
        <p className="mb-2">We offer world-class diagnostic services</p>
        <p className="mb-8">Your health, our commitment</p>

        {/* Navigation Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded">
              Home
            </button>
          </Link>
          <Link href="/about">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded">
              About
            </button>
          </Link>
          <Link href="/services">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded">
              Services
            </button>
          </Link>
          <Link href="/staff">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded">
              Staff
            </button>
          </Link>
          <Link href="/contact">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded">
              Contact
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
