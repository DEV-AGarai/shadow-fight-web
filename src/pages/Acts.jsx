import React from 'react'
import ActBanner from '../components/ActBanner'
import Navbar from '../components/Navbar'
import ActBoxes from '../components/ActBoxes'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Acts = () => {
useGSAP(() => {
  gsap.fromTo('.Act1', 
    {
      opacity: 0,
      y: 20,
      ease: "power1.inOut",
    },
    {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
      delay: 0.1,
      stagger: 0.1,
    }
  )
  }, [])

  return (
    <div>
      <Navbar />
      <ActBanner />
      <ActBoxes />
    </div>
  )
}

export default Acts