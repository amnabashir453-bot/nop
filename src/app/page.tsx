"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 text-gray-800 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-3xl font-extrabold tracking-wide text-green-700">
          DecoNest
        </h1>
        <nav className="flex gap-8 text-lg font-medium">
          <a href="/" className="hover:text-green-600">Home</a>
          <a href="/about" className="hover:text-green-600">About</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-gradient-to-r from-green-100 via-white to-gray-100"
      >
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
            Transform Your <span className="text-green-700">Home</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Explore modern and creative interior decoration ideas. We bring
            elegance and style to your living spaces with high-quality
            decorating solutions.
          </p>
          <button className="px-8 py-3 bg-green-700 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-green-600 transition">
            Get Started
          </button>
        </div>
        {/* Image Option */}
        <div className="mt-10 md:mt-0">
          <img
            src="/decor-home.jpg"
            alt="Home Decor"
            className="rounded-2xl shadow-lg w-[400px] md:w-[500px]"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-900 text-gray-400">
        © 2025 DecoNest. All Rights Reserved.
      </footer>
    </main>
  );
}
