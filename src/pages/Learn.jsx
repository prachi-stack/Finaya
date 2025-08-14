import React from 'react'
import Navbar from '../components/navbar'
import HeroSection from '../components/learn/HeroSection'
import TypeMessage from '../components/learn/TypeMessage'
import Footer from '../components/buying/Footer'
import BlogArticleSection from '../components/buying/BlogArticleSection'

const Learn = () => {
  return (
    <div className="px-2 pt-4 pb-2 space-y-8 mx-auto container">
      <div className="bg-[#007668] rounded-lg overflow-hidden ">
        <Navbar />
        <HeroSection />
        <TypeMessage />
      </div>


      <Footer />
      <BlogArticleSection />
    </div>

  )
}

export default Learn