export default function NewArrivalsSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-brand-red rounded"></div>
            <span className="text-base font-poppins font-semibold text-brand-red">
              Featured
            </span>
          </div>
          <h2 className="text-4xl font-inter font-semibold text-black tracking-[1.44px]">
            New Arrival
          </h2>
        </div>

        {/* Featured Products Layout */}
        <div className="flex gap-8">
          {/* Large Featured Product */}
          <div className="flex-1 bg-black rounded h-[600px] relative overflow-hidden">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/a2f51a44d2730433816804c2f19d44b84cb0195d?width=1034"
              alt="Olive Oil"
              className="absolute right-8 top-16 w-[517px] h-[451px] object-cover"
            />

            <div className="absolute left-8 bottom-8 z-10 max-w-[242px]">
              <h3 className="text-2xl font-inter font-semibold text-white mb-4 tracking-[0.72px]">
                Minyak Zaitun
              </h3>
              <p className="text-sm font-poppins text-white mb-4 leading-6">
                Menjaga Kesehatan dengan mengkonsumsi minyak rendah lemak
              </p>
              <div className="flex flex-col">
                <span className="text-base font-poppins font-medium text-white cursor-pointer hover:opacity-80">
                  Shop Now
                </span>
                <div className="w-20 h-px bg-white opacity-50"></div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8 w-[570px]">
            {/* Top Featured Product */}
            <div className="bg-gray-900 rounded h-[284px] relative overflow-hidden">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/ba577c48c695846dd771aeaf6a2711575c0ab910?width=734"
                alt="Beef"
                className="absolute right-5 top-5 w-[367px] h-[243px] object-cover"
              />

              <div className="absolute left-6 bottom-6 z-10 max-w-[255px]">
                <h3 className="text-2xl font-inter font-semibold text-white mb-4 tracking-[0.72px]">
                  Protein Hewani
                </h3>
                <p className="text-sm font-poppins text-white mb-4 leading-6">
                  Sapi berkualitas dari jepang yang diberi makan buah zaitun
                </p>
                <div className="flex flex-col">
                  <span className="text-base font-poppins font-medium text-white cursor-pointer hover:opacity-80">
                    Shop Now
                  </span>
                  <div className="w-20 h-px bg-white opacity-50"></div>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex gap-8">
              {/* Sugar Product */}
              <div className="flex-1 bg-black rounded h-[284px] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[196px] h-[196px] bg-gray-400/90 rounded-full blur-[150px] absolute"></div>
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/3f1721bd12e0e04082bbf7cbabf380c7cfde9e00?width=380"
                    alt="Sugar"
                    className="w-[190px] h-[221px] object-cover relative z-10"
                  />
                </div>

                <div className="absolute left-6 bottom-6 z-10 max-w-[191px]">
                  <h3 className="text-2xl font-inter font-semibold text-white mb-2 tracking-[0.72px]">
                    Gula
                  </h3>
                  <p className="text-sm font-poppins text-white mb-4 leading-6">
                    Gula murni dari alam
                  </p>
                  <div className="flex flex-col">
                    <span className="text-base font-poppins font-medium text-white cursor-pointer hover:opacity-80">
                      Shop Now
                    </span>
                    <div className="w-20 h-px bg-white opacity-50"></div>
                  </div>
                </div>
              </div>

              {/* Vegetables Product */}
              <div className="flex-1 bg-black rounded h-[284px] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[238px] h-[238px] bg-gray-400/90 rounded-full blur-[150px] absolute"></div>
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/cee87dc0535be378e4fcb8b814d11660dbcc352b?width=402"
                    alt="Vegetables"
                    className="w-[201px] h-[203px] object-cover relative z-10"
                  />
                </div>

                <div className="absolute left-6 bottom-6 z-10 max-w-[191px]">
                  <h3 className="text-2xl font-inter font-semibold text-white mb-2 tracking-[0.72px]">
                    Sayur
                  </h3>
                  <p className="text-sm font-poppins text-white mb-4 leading-6">
                    Nikmati kesegaran sayur
                  </p>
                  <div className="flex flex-col">
                    <span className="text-base font-poppins font-medium text-white cursor-pointer hover:opacity-80">
                      Shop Now
                    </span>
                    <div className="w-20 h-px bg-white opacity-50"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
