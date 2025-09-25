import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const categories = [
    "Beras dan biji-bijian",
    "Minyak dan Bumbu Dapur",
    "Protein Hewani",
    "Sayur-sayuran",
    "Buah-buahan",
    "Minuman dan Susu",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex gap-11">
        {/* Categories Sidebar */}
        <div className="w-52 flex-shrink-0">
          <div className="flex flex-col gap-4">
            {categories.map((category, index) => (
              <div
                key={index}
                className="text-base font-poppins text-black cursor-pointer hover:opacity-70"
              >
                {category}
              </div>
            ))}
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="w-px bg-black opacity-30 flex-shrink-0"></div>

        {/* Hero Banner */}
        <div className="flex-1">
          <div className="bg-black rounded h-[344px] relative overflow-hidden">
            {/* Background Image */}
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/03218d2fb9351da01fc613aa722c2b6a16cef1ae?width=992"
              alt="Fresh vegetables"
              className="absolute right-4 top-4 w-[496px] h-[352px] object-cover"
            />

            {/* Content */}
            <div className="absolute left-16 top-14 z-10">
              <div className="flex items-center gap-6 mb-16">
                {/* Apple logo placeholder */}
                <div className="w-12 h-12 bg-gray-600 rounded"></div>
              </div>

              <h2 className="text-5xl font-inter font-semibold text-white leading-[60px] tracking-[1.92px] mb-6 max-w-[294px]">
                Up to 10% off Voucher
              </h2>

              <div className="flex items-center gap-2 cursor-pointer group">
                <div className="flex flex-col">
                  <span className="text-base font-poppins font-medium text-white">
                    Shop Now
                  </span>
                  <div className="w-20 h-px bg-white"></div>
                </div>
                <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-white opacity-50"></div>
              <div className="w-3 h-3 rounded-full bg-white opacity-50"></div>
              <div className="w-3 h-3 rounded-full bg-brand-red border-2 border-white"></div>
              <div className="w-3 h-3 rounded-full bg-white opacity-50"></div>
              <div className="w-3 h-3 rounded-full bg-white opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
