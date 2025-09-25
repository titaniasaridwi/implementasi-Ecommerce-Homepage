import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";

export default function HotSalesSection() {
  const products = [
    {
      id: "1",
      name: "Bawang Putih Cimahi - 1kg",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/68c59de8d76ccf5a073f5793d021d280deaaedb2?width=344",
      currentPrice: "48.000 IDR",
      originalPrice: "60.000 IDR",
      discount: "-20%",
      rating: 5,
      reviewCount: 88,
    },
    {
      id: "2",
      name: "Terong Sukabumi - 1kg",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/b49034a2eedf5271ff884cd6b91389cb3e4207e9?width=382",
      currentPrice: "9.000 IDR",
      originalPrice: "10.000 IDR",
      discount: "-10%",
      rating: 4,
      reviewCount: 75,
      showAddToCart: true,
    },
    {
      id: "3",
      name: "Bayam Bandung - 1 Ikat",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c510e60a7e940d10b9e1126d84623802432405a0?width=340",
      currentPrice: "7.000 IDR",
      originalPrice: "10.000 IDR",
      discount: "-30%",
      rating: 5,
      reviewCount: 99,
    },
    {
      id: "4",
      name: "Garam Meja",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/780a7bdffb34d2576118544415a75f836848152a?width=214",
      currentPrice: "18.000 IDR",
      originalPrice: "20.000 IDR",
      discount: "-10%",
      rating: 4.5,
      reviewCount: 99,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex items-end justify-between">
          <div className="flex items-end gap-20">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-5 h-10 bg-brand-red rounded"></div>
                <span className="text-base font-poppins font-semibold text-brand-red">
                  Today's
                </span>
              </div>
              <h2 className="text-4xl font-inter font-semibold text-black tracking-[1.44px]">
                Hot Sales
              </h2>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
              <ChevronLeft className="w-6 h-6 text-black" />
            </button>
            <button className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
              <ChevronRight className="w-6 h-6 text-black" />
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex gap-8 overflow-x-auto pb-4">
          {products.map((product) => (
            <div key={product.id} className="flex-shrink-0">
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center">
          <button className="bg-brand-red text-white px-12 py-4 rounded text-base font-poppins font-medium hover:bg-brand-red/90 transition-colors">
            View All Products
          </button>
        </div>
      </div>
    </div>
  );
}
