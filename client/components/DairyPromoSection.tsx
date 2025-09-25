export default function DairyPromoSection() {
  const timeUnits = [
    { value: "05", label: "Days" },
    { value: "23", label: "Hours" },
    { value: "59", label: "Minutes" },
    { value: "35", label: "Seconds" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="bg-black rounded h-[500px] relative overflow-hidden">
        {/* Background Effect */}
        <div className="absolute right-0 top-0 w-[504px] h-[500px] rounded-full bg-gray-400/30 blur-[100px]"></div>

        {/* Content */}
        <div className="absolute left-14 top-16 z-10">
          <div className="mb-6">
            <span className="text-base font-poppins font-semibold text-brand-green">
              Categories
            </span>
          </div>

          <h2 className="text-5xl font-inter font-semibold text-white leading-[60px] tracking-[1.92px] mb-8 max-w-[443px]">
            Enhance Your Dairy Experience
          </h2>

          {/* Countdown Timer */}
          <div className="flex items-center gap-6 mb-10">
            {timeUnits.map((unit, index) => (
              <div
                key={index}
                className="w-16 h-16 bg-white rounded-full flex flex-col items-center justify-center"
              >
                <span className="text-base font-poppins font-semibold text-black leading-5">
                  {unit.value}
                </span>
                <span className="text-xs font-poppins text-black leading-5">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <button className="bg-brand-green text-white px-12 py-4 rounded text-base font-poppins font-medium hover:bg-brand-green/90 transition-colors">
            Buy Now!
          </button>
        </div>

        {/* Product Image */}
        <div className="absolute right-6 top-0 flex items-center justify-center h-full">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/a468bc74e199a52989936725894f4b1116f3e123?width=1364"
            alt="Dairy product"
            className="w-[682px] h-[418px] object-cover"
          />
        </div>
      </div>
    </div>
  );
}
