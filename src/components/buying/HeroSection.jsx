import React from 'react'
import Navbar from '../navbar'
import { Search } from 'lucide-react'


const HeroSection = () => {
  return (
    <div className='mx-auto container' style={{
      backgroundImage: "url('/one.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
      backgroundRepeat: "no-repeat"
    }}
    >
      <Navbar />
      <div className="text-white space-y-6 px-40 py-40">
        <h1 className=" font-medium text-7xl tracking-tight">
          Buy Your Dream  <br /> Without <span className="italic">Hassle.</span>
        </h1>
        <p className="text-2xl font-medium">
          Finaya takes care of finances while <br /> you are busy buying your dream home.
        </p>
        <div className="text-white flex space-x-4 ">
          <div className="space-y-4">
            <p className=" font-medium text-left">Location</p>
            <button className='border-2 backdrop-blur rounded-full border-white px-6 py-4 text-white/70 text-lg '>
              Enter city, address, ZIP code or MLS #
            </button>
          </div>
          <div className="space-y-4">
            <p className=" font-medium text-left">Price or Monthly Budget</p>
            <button className="border-2 rounded-full border-white w-full py-4 px-6 backdrop-blur text-white/70 text-lg">$ 240K - 260K</button>
          </div>
          <div className="flex items-end">
            <button className='bg-white border rounded-full text-[#007668]  px-8 py-4 flex items-center justify-center gap-2 font-medium text-lg'> <Search size={15} strokeWidth={2.5} /> Search</button>
          </div>
        </div>
      </div>

     </div>
  )
}

export default HeroSection