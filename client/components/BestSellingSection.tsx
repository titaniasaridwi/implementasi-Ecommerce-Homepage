import ProductCard from "./ProductCard";

export default function BestSellingSection() {
  const products = [
    {
      id: "1",
      name: "Kentang Gunung Sindur - 1kg",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/99e9e8efec08505280916e9f7ad367888f8a0a36?width=280",
      currentPrice: "20.000 IDR",
      rating: 5,
      reviewCount: 65,
    },
    {
      id: "2",
      name: "Seledri - 1 Ikat",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/1b9db62049fe3b4e025a96b3701c9a6c319bde16?width=356",
      currentPrice: "10.000 IDR",
      rating: 4.5,
      reviewCount: 65,
    },
    {
      id: "3",
      name: "Timun",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c027086d9f2c13f03e63f65d4311c2c4ada71365?width=382",
      currentPrice: "14.000 IDR",
      originalPrice: "20.000 IDR",
      rating: 4.5,
      reviewCount: 325,
    },
    {
      id: "4",
      name: "Kacang Panjang - 1 Ikat",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/bfe52afffbd81b812920c23abe87f4a2f78823b0?width=384",
      currentPrice: "5.000 IDR",
      rating: 4,
      reviewCount: 145,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="w-5 h-10 bg-brand-red rounded"></div>
              <span className="text-base font-poppins font-semibold text-brand-red">
                This Month
              </span>
            </div>
            <h2 className="text-4xl font-inter font-semibold text-black tracking-[1.44px]">
              Best Selling Products
            </h2>
          </div>

          {/* View All Button */}
          <button className="bg-brand-red text-white px-12 py-4 rounded text-base font-poppins font-medium hover:bg-brand-red/90 transition-colors">
            View All
          </button>
        </div>

        {/* Products Grid */}
        <div className="flex gap-8 overflow-x-auto pb-4">
          {products.map((product) => (
            <div key={product.id} className="flex-shrink-0">
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
