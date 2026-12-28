import React, { useState } from "react";
import { CiHeart, CiUser } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";
import { IoMdSearch } from "react-icons/io";
import { MdKeyboardArrowDown } from "react-icons/md";
import { CiMenuBurger } from "react-icons/ci";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { ImCross } from "react-icons/im";

const Navbar = () => {
  const [data, setdata] = useState(true)
  const [dark ,setdark] = useState(true)

  return (
    <>
      <div className={`flex justify-around ${dark ? "bg-[#F7F3E9]" : "bg-gray-800"} gap-5 items-center`}>
        <div className="h-24 w-24 ">
          <img src="/RetroRouteCo.png" alt="" />
        </div>

        <div className=" hidden sm:block">
          <div className="flex justify-between border border-gray-500 rounded-full px-28 items-center text-center">
            <div className="">
              <input
                className="bg-transparent"
                type="text"
                placeholder="Search product"
              />
            </div>

            <div className="text-white relative left-28  bg-[#F97316] border border-[#F97316] rounded-full  p-2 ">
              <IoMdSearch size={20} />
            </div>
          </div>
        </div>

        <div className={`flex gap-5  items-center ${dark ? "text-black" :"text-white"}  `}>
          <CiHeart size={25} className="hidden sm:block" />
          <FiShoppingCart size={25} />

          <div className=" flex items-center text-center bg-[#F97316] rounded-3xl px-3 py-2">
            <CiUser size={15} />
            <div className="hidden sm:block">login</div>
          </div>
          <div onClick={()=> setdark(!dark)} className=" flex items-center text-center bg-[#F97316] rounded-3xl px-3 py-2">
            <div className="hidden sm:block">dark mode</div>
          </div>

          <div className={`sm:hidden block`}>
            <button onClick={() => setdata(!data)}>
              {data ? <CiMenuBurger size={25} /> : <ImCross size={25} />}
            </button>
          </div>
        </div>
      </div>

      <div className="hidden sm:block">
        <div className="flex justify-center">
          <div className=" w-[75%]  bg-teal-700 rounded-2xl   ">
            <ul className="flex gap-10 p-2 rounded-2xl items-center text-center ">
              <li className="text-[#F97316] bg-[#F7F3E9] border  px-2 py-1 rounded-md text-center">
                home
              </li>
              <li className="text-yellow-50 hover:border hover:bg-teal-600 border-teal-600 px-2 py-1 rounded-md">
                Products
              </li>
              <div className="flex text-white hover:border hover:bg-teal-600 border-teal-600 px-2 py-1 rounded-md items-center text-center">
                <div className="">
                  <li className="">hot tubs</li>
                </div>
                <div className="">
                  <MdKeyboardArrowDown />
                </div>
              </div>
              <div className="flex hover:border hover:bg-teal-600 border-teal-600 px-2 py-1 rounded-md text-white items-center text-center">
                <div>
                  <li className="">pool</li>
                </div>
                <div className="">
                  <MdKeyboardArrowDown />
                </div>
              </div>

              <li className="text-yellow-50 hover:border hover:bg-teal-600 border-teal-600 px-2 py-1 rounded-md">
                Contact
              </li>
              <li className="text-yellow-50 hover:border hover:bg-teal-600 border-teal-600 px-2 py-1 rounded-md">
                About us
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={`${data ? "hidden" : "block"}`}>
        <div className="">
          <div className="flex justify-around border mt-5 rounded-full">
            <input type="text" placeholder="Search Products" />
            <IoMdSearch
              size={35}
              className="bg-[#F97316] text-white rounded-full border p-2"
            />
          </div>
        </div>

        <div className="">
          <ul className="">
            <li className="font-semibold p-3">Home</li>
            <li className="font-semibold p-3">Products</li>
            <p className="">Categories</p>

            <div className="flex text-center items-center gap-4 p-3">
              <MdOutlineKeyboardArrowRight />
              <li className="font-semibold">Hot Tubs</li>
            </div>
            <div className="flex text-center items-center gap-4 p-3">
              <MdOutlineKeyboardArrowRight />
              <li className="font-semibold">pool</li>
            </div>
            <li className="font-semibold p-3">About</li>
            <li className="font-semibold p-3">Contact</li>
          </ul>
        </div>
        <div className="flex justify-around">
          <div className="flex items-center text-center gap-3">
            <CiHeart size={25} className="text-cyan-700" />
            <p>Favroites</p>
          </div>
          <div className="flex items-center text-center gap-3">
            <FiShoppingCart size={25} className="text-cyan-700" />
            <p>Cart</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
