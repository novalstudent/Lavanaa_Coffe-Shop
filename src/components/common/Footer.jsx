const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Lavanaa</h3>
            <p className="text-gray-400">Crafting perfect coffee moments since 2024</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Jam Operasional</h4>
            <p className="text-gray-400">Senin - Jumat: 08:00 - 22:00</p>
            <p className="text-gray-400">Sabtu - Minggu: 09:00 - 23:00</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Kontak</h4>
            <p className="text-gray-400">📞 +62 812 3456 7890</p>
            <p className="text-gray-400">📧 hello@lavanaa.com</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                Twitter
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} Lavanaa Coffee Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
