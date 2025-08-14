import { ArrowRight } from 'lucide-react'
import React from 'react'

const FeaturesSection = () => {
    return (
        <div className='px-40 py-20 flex justify-between mx-auto container'>
            <div className="">
                <h1 className=" text-4xl font-medium mb-20">
                    Find your dream home and indulge in <br /> a life of <span className="text-[#007668]"> elegance, sophistication, and <br /> perfect living. </span>
                </h1>
                <div className="flex">
                    <img src="/profile1.png" alt="" className="object-contain -ml-0 z-30 relative" />
                    <img src="/profile2.png" alt="" className="object-contain -ml-4 z-20 relative" />
                    <img src="/profile3.png" alt="" className="object-contain -ml-4 z-10 relative" />
                </div>
                <p className="text-[#707070]">
                    The experience of buying a home was very immaculate and it took very little <br /> less documents to buy my dream home
                </p>
                <button className=" flex items-center gap-2 py-2 px-4 rounded-full border-[#191919] border text-lg mt-4">
                    Our Trusted Lenders <ArrowRight strokeWidth={1} />
                </button>
            </div>

            <div className="flex py-8 space-x-4 mr-10">
                <div className="flex flex-col justify-between mt-10">
                    <img src="/logo1.png" alt="" className="w-25" />
                    <img src="logo2.png" alt="" className="w-25" />
                    <img src="/logo3.png" alt="" className="w-25" />
                    <img src="/logo4.png" alt="" className="w-25" />
                    <img src="/logo5.png" alt="" className="w-25" />
                </div>
                <div className="flex flex-col justify-between mb-10">
                     <img src="/logo6.png" alt="" className="w-25" />
                    <img src="logo7.png" alt="" className="w-25" />
                    <img src="/logo8.png" alt="" className="w-25" />
                    <img src="/logo9.png" alt="" className="w-25" />
                    <img src="/logo10.png" alt="" className="w-25" />
                </div>
            </div>
        </div>
    )
}

export default FeaturesSection