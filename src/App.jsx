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
  const [cart, setCart] = useState([]);

  const handleCart = (dessert) => {
    setCart((prev) => [...prev, dessert]);
    console.log(cart)
  };

  return (
    <div className="min-h-screen bg-[##fcf9f7] px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row">
        {/* Main content */}
        <div className="flex-1">
          <h1 className="mb-8 text-4xl font-bold text-[#2B2320]">Desserts</h1>

          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            {dessert.map((d, id) => {
              const isMatched = cart.some((item) => item.name === d.name);
              return (
                <div className="flex flex-col" key={id}>
                  <div className="relative overflow-hidden rounded-2xl h-[270px]">
                    <img
                      src={d.image.desktop}
                      alt="Waffle with Berries"
                      className="h-[250px] w-full object-cover"
                    />

                    {isMatched ? (
                      <div className="absolute w-[150px] justify-between bottom-0 left-15 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-[#c73a0f]">
                        <button className="cursor-pointer">
                          <img src={Increment} alt="" />
                        </button>

                        <p>1</p>

                        <button className="cursor-pointer">
                          <img src={Decrement} alt="" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleCart(d.name)}
                        className="absolute w-[150px] bottom-0 left-15 rounded-full px-4 py-2 text-sm font-semibold bg-[#c73a0f] text-white cursor-pointer"
                      >
                        Add to Cart
                      </button>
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
          {cart.length === 0 ? (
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
                Your Cart {cart.length}
              </h2>
              {cart.map((items , id) => {
                return;
                <div className="flex items-center justify-between " key={id}>
                  <div className="">
                    <div className="">
                      <h3>{items.name}</h3>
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
                </div>;
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
