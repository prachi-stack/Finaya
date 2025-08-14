import { ArrowRight, Mic } from 'lucide-react'
import React from 'react'

const TypeMessage = () => {
    return (
        <div className='bg-white/80 backdrop-blur-[100px] pt-4 pb-8'>
            <div className=" bg-white text-black rounded-xl flex items-center gap-4 px-4 py-3 w-full max-w-xl mx-auto">
                <Mic className='w-6 h-6' />
                <img src="/imageicon.png" alt="" className="w-5 h-5" />
                <input
                    type="text"
                    placeholder="Type message"
                    className="flex-1 text-black/20 font-medium"
                />
                <button className="">
                    <img src="/send.png" alt="" className="w-6 h-6" />
                </button>
            </div>
        </div>
    )
}

export default TypeMessage