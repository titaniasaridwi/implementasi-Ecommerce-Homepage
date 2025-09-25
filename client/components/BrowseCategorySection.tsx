export default function BrowseCategorySection() {
  const categories = [
    {
      id: "1",
      name: "Sayur-sayuran",
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/b86984ef8629d278ef800e094aaacafd3955edc0?width=126",
      isActive: false,
    },
    {
      id: "2",
      name: "Minuman dan Susu",
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/e40731630e5a0fdddfd53e8a44a5468bce3842cf?width=112",
      isActive: false,
    },
    {
      id: "3",
      name: "Minyak dan bumbu",
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/1d76a8c6635f1563b82e01d293824b3369f28a44?width=120",
      isActive: false,
    },
    {
      id: "4",
      name: "Buah-buahan",
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/f21f95a552fe338b2f4864a5743e159fde4dadc5?width=132",
      isActive: false,
    },
    {
      id: "5",
      name: "Protein hewani",
      icon: "https://api.builder.io/api/v1/image/assets/TEMP/38c08811ef86e153a577de26bf3f9f327d0293d9?width=138",
      isActive: true,
    },
    {
      id: "6",
      name: "Beras dan Bijian",
      icon: "/placeholder-grain.svg",
      isActive: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-brand-red rounded"></div>
            <span className="text-base font-poppins font-semibold text-brand-red">
              Categories
            </span>
          </div>
          <h2 className="text-4xl font-inter font-semibold text-black tracking-[1.44px]">
            Browse By Category
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="flex gap-8 overflow-x-auto pb-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`flex-shrink-0 w-[170px] h-[145px] rounded border cursor-pointer transition-all hover:shadow-md ${
                category.isActive
                  ? "bg-brand-red border-brand-red"
                  : "bg-white border-black/30 hover:border-brand-red"
              }`}
            >
              <div className="flex flex-col items-center justify-center h-full p-6 gap-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  <img
                    src={category.icon}
                    alt={category.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <span
                  className={`text-base font-poppins text-center ${
                    category.isActive ? "text-white" : "text-black"
                  }`}
                >
                  {category.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
