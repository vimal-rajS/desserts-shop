import { useState } from "react";
import "./App.css";
import CartEmpty from "./assets/images/illustration-empty-cart.svg";
import Cart from "./assets/images/icon-add-to-cart.svg";
import Desserts from "./data.json";
import Remove from "./assets/images/icon-remove-item.svg";
import Increment from "./assets/images/icon-increment-quantity.svg";
import Decrement from "./assets/images/icon-decrement-quantity.svg";

export default function DessertShop() {
  const [dessert, setDessert] = useState(Desserts);
  const [isfull, setIsfull] = useState(true);

//  const handleCart = (cartId) => {
//   const isMatched = cart.some((item) => item.id === cartId);

//   if (isMatched) {
//     return true;
//   }

//   return false;
// };
  return (
    <div className="min-h-screen bg-[##fcf9f7] px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row">
        {/* Main content */}
        <div className="flex-1">
          <h1 className="mb-8 text-4xl font-bold text-[#2B2320]">Desserts</h1>

          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            {dessert.map((d, id) => {
              return (
                <div className="flex flex-col" key={id}>
                  <div className="relative overflow-hidden rounded-2xl h-[270px]">
                    <img
                      src={d.image.desktop}
                      alt="Waffle with Berries"
                      className="h-[250px] w-full object-cover"
                    />
                    {isfull ? (
                      <button
                        className="absolute w-[150px] bottom-0 left-15 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2B2320] border-black-400 border-solid border-1 shadow-sm transition hover:bg-gray-200 active:scale-95  cursor-pointer"
                        onClick={() => {
                          handleCart(d.id);
                        }}
                      >
                        <img src={Cart} alt="" />
                        Add to Cart
                      </button>
                    ) : (
                      <div className="absolute w-[150px] justify-between bottom-0 left-15 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-[#c73a0f] shadow-sm transition active:scale-95">
                        <button className="p-1 rounded-full border-1 border-white">
                          <img src={Increment} alt="" />
                        </button>
                        <p className="text-white">3</p>

                        <button className="p-1 h-[20px] rounded-full border-1 border-white">
                          <img src={Decrement} alt="" />
                        </button>
                      </div>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-[#ad8985]">{d.name}</p>
                  <p className="text-base font-semibold text-[#2B2320]">
                    {d.category}
                  </p>
                  <p className="text-base font-bold text-[#c73a0f]">
                    ${d.price}0
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart sidebar */}
        <div className="w-full flex-shrink-0 lg:w-80">
          {isfull ? (
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-extrabold text-[#D2571E]">
                Your Cart (0)
              </h2>

              <div className="flex flex-col items-center py-6 text-center">
                <div className="">
                  <img src={CartEmpty} alt="" />
                </div>
                <p className="mt-4 text-sm text-[#ad8985] font-medium">
                  Your added items will appear here
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-extrabold text-[#D2571E]">
                Your Cart (5)
              </h2>
              <div className="flex items-center justify-between ">
                <div className="">
                  <div className="">
                    <h3>Classic</h3>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-[#c73a0f] font-bold text-bash">
                      1x
                    </span>
                    <span className="text-[#c9aea6] font-bold text-bash">
                      1x
                    </span>
                    <span className="text-[#ad8985] font-bold text-bash">
                      1x
                    </span>
                  </div>
                </div>
                <div className="">
                  <button className="cursor-pointer">
                    <img
                      src={Remove}
                      alt=""
                      className="rounded-full border-2 p-2 border-[#87635a]"
                    />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
