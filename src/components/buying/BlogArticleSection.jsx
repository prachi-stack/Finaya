import { ArrowRight, ArrowUpRight } from 'lucide-react'
import React from 'react'

const BlogArticleSection = () => {
    return (
        <div className='px-40 mb-10 mx-auto container'>
            <h6 className="text-[#191919]">BLOG AND ARTICLE</h6>
            <h1 className="text-5xl font-semibold mt-2 mb-20">Real Estate <span className="text-[#007668] italic">Handbooks</span>
            </h1>
            <div className="flex justify-between gap-8">
                <div className="space-y-8">
                    <img src="/blog1.png" alt="" className="" />
                    <p className="text-xl font-medium text-[#191919]">Smart Homes: Transforming Modern <br /> Living with Technology</p>
                    <div className="flex justify-between">
                        <p className="text-[#707070]">Jan 1, 2025</p>
                        <div className="flex items-center gap-2">
                            <span className="text-base leading-none">Read more</span>
                            <ArrowUpRight size={18} strokeWidth={2} className="align-middle" />
                        </div>
                    </div>
                </div>
                <div className="space-y-8">
                    <img src="/blog2.png" alt="" className="" />
                    <p className="text-xl font-medium text-[#191919]">Luxury Living Trends: What <br /> Homebuyers Want in 2025</p>
                    <div className="flex justify-between">
                        <p className="text-[#707070]">Jan 13, 2025</p>
                        <div className="flex items-center gap-2">
                            <span className="text-base leading-none">Read more</span>
                            <ArrowUpRight size={18} strokeWidth={2} className="align-middle" />
                        </div>
                    </div>
                </div>
                <div className="space-y-8">
                    <img src="/blog3.png" alt="" className="" />
                    <p className="text-xl font-medium text-[#191919]">The Future of Urban Living: Answer to <br /> Overpopulation?</p>
                    <div className="flex justify-between">
                        <p className="text-[#707070]">Jan 10, 2025</p>
                        <div className="flex items-center gap-2">
                            <span className="text-base leading-none">Read more</span>
                            <ArrowUpRight size={18} strokeWidth={2} className="align-middle" />
                        </div>
                    </div>
                </div>
            </div>
            <button className=" flex items-center gap-2 py-2 px-4 rounded-full border-[#191919] border text-lg mt-10">
                Check Other Articles
                <ArrowRight strokeWidth={1} />
            </button>
        </div>
    )
}

export default BlogArticleSection