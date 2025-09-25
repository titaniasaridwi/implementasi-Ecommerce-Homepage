import { Search, ShoppingCart, User, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <div>
      {/* Top Banner */}
      <div className="bg-black text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1 flex-1 justify-center">
            <span className="text-sm font-poppins">
              Summer Sale For Some Vegetables, Fruits and Meats - OFF 50%!
            </span>
            <span className="text-sm font-poppins font-semibold underline ml-2 cursor-pointer hover:opacity-80">
              ShopNow
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-poppins">English</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-inter font-bold text-black tracking-wide">
                Qonnectiq
              </h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-12">
              <div className="flex flex-col items-center">
                <span className="text-base font-poppins text-black hover:opacity-70 cursor-pointer">
                  Home
                </span>
                <div className="w-12 h-[1px] bg-black opacity-50 mt-1"></div>
              </div>
              <span className="text-base font-poppins text-black hover:opacity-70 cursor-pointer">
                Category
              </span>
              <span className="text-base font-poppins text-black hover:opacity-70 cursor-pointer">
                About
              </span>
              <span className="text-base font-poppins text-black hover:opacity-70 cursor-pointer">
                Order
              </span>
            </nav>

            {/* Search and Actions */}
            <div className="flex items-center gap-6">
              {/* Search Bar */}
              <div className="hidden md:flex items-center bg-gray-100 rounded px-5 py-2 w-64">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="bg-transparent text-sm font-poppins text-black placeholder-black placeholder-opacity-50 flex-1 outline-none"
                />
                <Search className="w-6 h-6 text-black ml-8" />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4">
                {/* Cart */}
                <div className="relative cursor-pointer">
                  <ShoppingCart className="w-6 h-6 text-black" />
                  <div className="absolute -top-2 -right-2 bg-brand-red text-white text-xs font-poppins rounded-full w-4 h-4 flex items-center justify-center">
                    2
                  </div>
                </div>

                {/* User */}
                <div className="w-8 h-8 bg-brand-red rounded-full flex items-center justify-center cursor-pointer">
                  <User className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
