import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">Lavanaa</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Beranda
            </a>
            <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Menu
            </a>
            <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Tentang
            </a>
            <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Kontak
            </a>
          </nav>

          <div className="relative">
            <button className="p-2 rounded-full hover:bg-amber-50 transition-colors">
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3 animate-slide-down">
            <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors py-2">
              Beranda
            </a>
            <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors py-2">
              Menu
            </a>
            <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors py-2">
              Tentang
            </a>
            <a href="#" className="text-gray-700 hover:text-amber-600 transition-colors py-2">
              Kontak
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
