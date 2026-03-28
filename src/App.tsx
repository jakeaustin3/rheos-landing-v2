import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SocialProof from './components/SocialProof'
import DistributionPipeline from './components/DistributionPipeline'
import ProblemSection from './components/ProblemSection'
import ComparisonSection from './components/ComparisonSection'
import UseCases from './components/UseCases'
import Features from './components/Features'
import SlotMachineSection from './components/SlotMachineSection'
import DashboardShowcase from './components/DashboardShowcase'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-rheos-950 text-text-primary font-sans antialiased">
      <Navbar />
      <Hero />
      <SocialProof />
      <DistributionPipeline />
      <ProblemSection />
      <ComparisonSection />
      <UseCases />
      <Features />
      <SlotMachineSection />
      <DashboardShowcase />
      <FinalCTA />
      <Footer />
    </div>
  )
}

export default App
