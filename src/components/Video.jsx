import React from 'react'
import myVideo from '../assets/opening video.mp4';
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
const Video = () => {

  useGSAP(() => {
  gsap.fromTo('.main', 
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
        <div className="main">
        <div className="video-title">
            <h1>Shadow Fight 2</h1>
        </div>
        
        <div className='video-container'>
            <video src={myVideo} autoPlay muted loop />
            <div className="bg-overlay"></div>
        </div>
        <div className="description">
          <div className='glass-container'>
            <p> Once, I was a great, invincible warrior. And no one dared to stand in my way. I travelled the lands, searching for a worthy battle, until I discovered the Gates of Shadows. 
              I broke the laws of the elders and opened the gates. The demons of the other world were beyond them, they rushed upon me, tearing my flesh, draining my soul, turning me to a Shadow. 
              And now for eternity, I am doomed to wander the world, and fight the demons I freed!</p>
            <p>In Shadow Fight 2, the protagonist, initially a legendary and invincible warrior, became obsessed with finding a worthy opponent. His arrogance led him to open the Gates of Shadows, 
              unleashing six powerful demons and transforming himself into a faceless, physical silhouette. The game's story follows this "Shadow" as he battles the unleashed demons, defeats other opponents to gain their demon seals, 
              and seeks to reseal the Gates of Shadows and reclaim his lost flesh and honor. </p>
        </div>
        </div>
        
      </div> Video</div>
  )
}

export default Video