import HowWeWork from '../components/buying/HowWeWork'
import HeroSection from '../components/buying/HeroSection'
import FeaturesSection from '../components/buying/FeaturesSection'
import BlogArticleSection from '../components/buying/BlogArticleSection'
import Footer from '../components/buying/Footer'

const Buy = () => {
  return (
    <div className='px-2 pt-4 pb-2'>
      <HeroSection />
      <HowWeWork />
      <FeaturesSection />
      <BlogArticleSection />
      <Footer/>
    </div>
  )
}

export default Buy