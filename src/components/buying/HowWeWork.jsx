import React from 'react'

const HowWeWork = () => {
    return (
        <div className='py-10 px-40 mx-auto container'>
            <h6 className='text-[#191919] mb-2'>How We Work</h6>
            <h1 className='text-5xl font-semibold tracking-tight'>Home Buying <span className='text-[#007668] italic'>Made Simple</span>
            </h1>
            <div className="flex justify-between mt-20">
                <div className="space-y-2 mr-8">
                    <img src="/home1.png" alt="" className="" />
                    <h4 className='text-2xl font-medium'>One Click Home Tours</h4>
                    <p className="text-[#707070]">
                        Voluptas rerum quam non. Qui <br /> voluptas eum sint nostrum <br /> quod. Voluptates voluptatum...
                    </p>
                </div>
                <div className="space-y-2 mr-12">
                    <h4 className='text-2xl font-medium'>Make An Offer</h4>
                    <p className="text-[#707070]">
                        Sed ullam corporis amet. Aut <br /> voluptas laborum. Accusamus et i... 
                    </p>
                    <img src="/home2.png" alt="" className="" />

                </div>
                <div className="space-y-2 mr-4">
                    <img src="home3.png" alt="" className="" />
                    <h4 className='text-2xl font-medium'>Get A Loan</h4>
                    <p className="text-[#707070]">
                        Rem repellendus ut et ea. <br /> Minus quaerat ut nesciunt. <br /> Neque cumque dolores vitae...
                    </p>
                </div>
                <div className="space-y-4">
                    <h4 className='text-2xl font-medium'>Close The Deal</h4>
                    <p className="text-[#707070]">Nam modi sequi fuga facilis <br /> cupiditate cum. Corrupti veritatis...</p>
                    <img src="home4.png" alt="" className="" />
                </div>
            </div>
        </div>
    )
}

export default HowWeWork