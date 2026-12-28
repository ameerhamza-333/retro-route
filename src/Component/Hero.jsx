import React from 'react'
import { FaTruck } from "react-icons/fa";
import { IoShieldOutline } from "react-icons/io5";
import { MdOutlineHeadphones } from "react-icons/md";
import { MdEco } from "react-icons/md";





const Hero = () => {
  return (
    <>
      <div className="">
        <div className="flex justify-center mt-5 ">
          <img className='w-[80%] h-[63vh] rounded-2xl' src="/img.png" alt="" />
        </div>
        <div className=" grid grid-cols-4 mt-5 justify-center   mb-5">
          <div className=" text-center items-center">
            <FaTruck size={30} className='text-orange-500' />
            <div>
              <p>Free Water Test</p>
              <p>Free Water Test</p>
            </div>

          </div>
          <div className=" text-center items-center">
            <IoShieldOutline size={30} className='text-orange-500' />
            <div>
              <p>Secure Payment</p>
              <p>SSL encrypted checkout</p>
            </div>

          </div>
          <div className="text-center items-center">
            <MdOutlineHeadphones size={30} className='text-orange-500' />
            <div>
              <p>Expert Support</p>
              <p>24/7 customer service</p>
            </div>
          </div>
          <div className="text-center items-center">
            <MdEco size={30} className='text-orange-500' />
            <div>
              <p>Eco Friendly</p>
              <p>Sustainable products</p>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default Hero
