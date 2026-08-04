export default function DessertShop() {
  return (
    <div className="min-h-screen bg-[#FBF1E8] px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row">
        {/* Main content */}
        <div className="flex-1">
          <h1 className="mb-8 text-4xl font-extrabold text-[#2B2320]">Desserts</h1>

          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&q=80"
                  alt="Waffle with Berries"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Waffle</p>
              <p className="text-base font-bold text-[#2B2320]">Waffle with Berries</p>
              <p className="text-base font-bold text-[#D2571E]">$6.50</p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&q=80"
                  alt="Vanilla Bean Crème Brûlée"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Crème Brûlée</p>
              <p className="text-base font-bold text-[#2B2320]">Vanilla Bean Crème Brûlée</p>
              <p className="text-base font-bold text-[#D2571E]">$7.00</p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&q=80"
                  alt="Macaron Mix of Five"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Macaron</p>
              <p className="text-base font-bold text-[#2B2320]">Macaron Mix of Five</p>
              <p className="text-base font-bold text-[#D2571E]">$8.00</p>
            </div>

            {/* Card 4 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80"
                  alt="Classic Tiramisu"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Tiramisu</p>
              <p className="text-base font-bold text-[#2B2320]">Classic Tiramisu</p>
              <p className="text-base font-bold text-[#D2571E]">$5.50</p>
            </div>

            {/* Card 5 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=80"
                  alt="Pistachio Baklava"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Baklava</p>
              <p className="text-base font-bold text-[#2B2320]">Pistachio Baklava</p>
              <p className="text-base font-bold text-[#D2571E]">$4.00</p>
            </div>

            {/* Card 6 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&q=80"
                  alt="Lemon Meringue Pie"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Pie</p>
              <p className="text-base font-bold text-[#2B2320]">Lemon Meringue Pie</p>
              <p className="text-base font-bold text-[#D2571E]">$5.00</p>
            </div>

            {/* Card 7 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1586985289906-406988974504?w=600&q=80"
                  alt="Red Velvet Cake"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Cake</p>
              <p className="text-base font-bold text-[#2B2320]">Red Velvet Cake</p>
              <p className="text-base font-bold text-[#D2571E]">$4.50</p>
            </div>

            {/* Card 8 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80"
                  alt="Salted Caramel Brownie"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Brownie</p>
              <p className="text-base font-bold text-[#2B2320]">Salted Caramel Brownie</p>
              <p className="text-base font-bold text-[#D2571E]">$5.50</p>
            </div>

            {/* Card 9 */}
            <div className="flex flex-col">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80"
                  alt="Vanilla Panna Cotta"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] shadow-sm transition hover:bg-[#FBF1E8] active:scale-95">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D2571E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </button>
              </div>
              <p className="mt-3 text-sm text-[#A99C90]">Panna Cotta</p>
              <p className="text-base font-bold text-[#2B2320]">Vanilla Panna Cotta</p>
              <p className="text-base font-bold text-[#D2571E]">$6.50</p>
            </div>
          </div>
        </div>

        {/* Cart sidebar */}
        <div className="w-full flex-shrink-0 lg:w-80">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-extrabold text-[#D2571E]">Your Cart (0)</h2>

            <div className="flex flex-col items-center py-6 text-center">
              <svg width="120" height="90" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="60" cy="82" rx="42" ry="6" fill="#F3E7DE" />
                <path d="M20 45c0-14 13-25 30-25s30 11 30 25v18c0 5-13 9-30 9s-30-4-30-9V45z" fill="#C9A2A0" />
                <ellipse cx="50" cy="45" rx="30" ry="10" fill="#DAB6B2" />
                <path d="M70 40c8 2 15 6 15 12v14c0 4-8 7.5-18 8.5" fill="#B98E8B" />
                <path d="M78 30c8 1 14 5 14 10v13c0 3.5-6.5 6.5-14 7.5V30z" fill="#C9A2A0" />
                <ellipse cx="92" cy="40" rx="14" ry="6" fill="#DAB6B2" />
              </svg>
              <p className="mt-4 text-sm text-[#A99C90]">Your added items will appear here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
