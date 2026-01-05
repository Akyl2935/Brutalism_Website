import { usePageTransition } from '../hooks/usePageTransition'
import Hero from '../components/home/Hero'
import StatsSection from '../components/home/StatsSection'
import EraPreview from '../components/home/EraPreview'
import IconicMoments from '../components/home/IconicMoments'
import QuotesSection from '../components/home/QuotesSection'
import FeaturedArtists from '../components/home/FeaturedArtists'
import './Home.css'

function Home() {
  const pageRef = usePageTransition()

  return (
    <div className="home-page" ref={pageRef}>
      <Hero />
      <StatsSection />
      <EraPreview />
      <IconicMoments />
      <QuotesSection />
      <FeaturedArtists />
    </div>
  )
}

export default Home
