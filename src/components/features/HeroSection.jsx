const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-amber-900 via-amber-800 to-amber-700 text-white py-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      <div className="absolute top-20 right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl animate-pulse"></div>

      <div className="relative container mx-auto px-6 text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Lavanaa
            <span className="block text-amber-300 text-3xl md:text-4xl mt-2">Coffee Shop</span>
          </h1>
          <p className="text-xl md:text-2xl text-amber-100 max-w-2xl mx-auto mb-8">Setiap cangkir adalah karya seni, setiap tegukan adalah kebahagiaan</p>
          <div className="flex gap-4 justify-center">
            <div className="w-20 h-1 bg-amber-400 rounded-full"></div>
            <div className="w-12 h-1 bg-amber-300 rounded-full"></div>
            <div className="w-8 h-1 bg-amber-200 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
