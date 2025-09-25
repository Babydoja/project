import React from 'react'
import Navbar from '../component/Navbar'
import Hero from '../component/Hero'
import Card from '../component/Card'
import Explore from '../component/Explore'
import UseStateExamples from '../component/UseStateExamples'


export default function LandingPage() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Card/>
      <Explore/>
      <UseStateExamples/>
    </>
  )
}
