import React from 'react'
import { FaFacebookF } from "react-icons/fa";


const Footer = () => {
  return (
    <>

      <footer className='bg-[#111827] h-96'>
        <div className='flex'>
          <div className='h-24 w-24 '>
            <img src="https://retroroute.vercel.app/RetroRouteCo.png" alt="" />
          </div>

          <div className='text-white'>
            <h5>RetroRoute Co</h5>
            <p>Pool & Hot tub Supplies</p>
          </div>



        </div>

        <div>
          <p className='text-white'>Canada's trusted source for premium spa and <br /> pool supplies. Quality products, expert advice, <br /> and fast delivery across Ontario.</p>
        </div>
        <div className="">
          <FaFacebookF />

        </div>




      </footer >

    </>
  )
}

export default Footer
