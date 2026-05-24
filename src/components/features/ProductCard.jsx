import { useState } from "react";
import Button from "../ui/Button";

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden h-64 bg-amber-50">
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
        <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg transform transition-all duration-300 group-hover:rotate-12">{product.category}</div>
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-6 transition-opacity duration-300">
            <Button variant="secondary" className="text-sm px-4 py-2">
              Lihat Detail
            </Button>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-bold text-xl text-gray-800 mb-2 line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-amber-600">{product.price}</span>
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">★</span>
            <span className="text-sm text-gray-600">{product.rating.toFixed(1)}</span>
          </div>
        </div>
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">{product.description}</p>
        <Button variant="primary" className="w-full text-center justify-center">
          Pesan Sekarang
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
