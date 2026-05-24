import { useProducts } from "./hooks/useProducts";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import HeroSection from "./components/features/HeroSection";
import SearchBar from "./components/features/SearchBar";
import ProductGrid from "./components/features/ProductGrid";
import LoadingSpinner from "./components/common/LoadingSpinner";

function App() {
  const { products, loading, error, searchQuery, handleSearch } = useProducts();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50 to-white">
      <Header />

      <main className="flex-grow">
        <HeroSection />

        <div className="container mx-auto px-6 py-12">
          <div className="mb-12">
            <SearchBar onSearch={handleSearch} initialQuery={searchQuery} />
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="text-center py-16">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
                <p className="text-red-600 font-semibold mb-2">⚠️ Error</p>
                <p className="text-red-500">{error}</p>
                <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                  Coba Lagi
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6 text-gray-600">
                Menampilkan <span className="font-bold text-amber-600">{products.length}</span> menu kopi
                {searchQuery && ` untuk pencarian "${searchQuery}"`}
              </div>
              <ProductGrid products={products} />
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
