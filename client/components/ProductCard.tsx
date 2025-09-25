import { Heart, Eye, Star } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  currentPrice: string;
  originalPrice?: string;
  discount?: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  showAddToCart?: boolean;
}

export default function ProductCard({
  name,
  image,
  currentPrice,
  originalPrice,
  discount,
  rating,
  reviewCount,
  isNew = false,
  showAddToCart = false,
}: ProductCardProps) {
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < Math.floor(rating)
              ? "fill-yellow-400 text-yellow-400"
              : i < rating
                ? "fill-yellow-400/50 text-yellow-400"
                : "fill-black/25 text-black/25"
          }`}
        />,
      );
    }
    return stars;
  };

  return (
    <div className="group cursor-pointer">
      {/* Product Image Container */}
      <div className="relative bg-gray-100 rounded w-[270px] h-[250px] mb-4 overflow-hidden">
        {/* Discount Badge */}
        {discount && (
          <div className="absolute top-3 left-3 bg-brand-red text-white text-xs font-poppins px-3 py-1 rounded z-10">
            {discount}
          </div>
        )}

        {/* New Badge */}
        {isNew && (
          <div className="absolute top-3 left-3 bg-brand-green text-white text-xs font-poppins px-3 py-1 rounded z-10">
            NEW
          </div>
        )}

        {/* Action Icons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50">
            <Heart className="w-4 h-4 text-black" />
          </div>
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50">
            <Eye className="w-4 h-4 text-black" />
          </div>
        </div>

        {/* Product Image */}
        <div className="flex items-center justify-center h-full p-9">
          <img
            src={image}
            alt={name}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Add to Cart Overlay */}
        {showAddToCart && (
          <div className="absolute bottom-0 left-0 right-0 bg-black text-white text-center py-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-200">
            <span className="text-base font-poppins font-medium">
              Add To Cart
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="text-base font-poppins font-medium text-black">
          {name}
        </h3>

        <div className="flex items-center gap-3">
          <span className="text-base font-poppins font-medium text-brand-red">
            {currentPrice}
          </span>
          {originalPrice && (
            <span className="text-base font-poppins font-medium text-black line-through opacity-50">
              {originalPrice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center">{renderStars(rating)}</div>
          <span className="text-sm font-poppins font-semibold text-black opacity-50">
            ({reviewCount})
          </span>
        </div>
      </div>
    </div>
  );
}
