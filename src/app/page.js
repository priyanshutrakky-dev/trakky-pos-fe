
import {
  CTAComponent,
  FeaturesPOS,
  HeroSection,
  HowItWorksSection,
  OurPartner,
  Testimonial
} from '@/components'
import React from 'react'

// ---------------------------------------

const Home = () => {
  return (
    <>
      <HeroSection />
      <FeaturesPOS />
      <HowItWorksSection />
      <OurPartner />
      <CTAComponent />
      <Testimonial />
    </>
  )
}

export default Home
