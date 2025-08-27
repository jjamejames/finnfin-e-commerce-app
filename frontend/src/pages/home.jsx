import React from 'react'
import Hero from '../components/hero'
import LatestCollection from '../components/latestCollection'
import BestSeller from '../components/bestseller'
import OurPolicy from '../components/ourPolicy'
import NewsletterBox from '../components/newsletterBox'
Hero
function Home() {
  return (
    <div>
      <Hero></Hero>
      <LatestCollection></LatestCollection>
      <BestSeller></BestSeller>
      <OurPolicy></OurPolicy>
      <NewsletterBox></NewsletterBox>
    </div>
  )
}

export default Home
