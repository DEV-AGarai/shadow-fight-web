import React from 'react'
import gates from '../assets/gates of shadows.mp4'
import Navbar from '../components/Navbar'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const GatesOfShadows = () => {
  useGSAP(() => {
  gsap.fromTo('.video-title', 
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
      <div className="video-container">
        <video src={gates} autoPlay muted loop></video>
      </div>
      <div className="video-title">Gates of Shadows</div>
      <div className="text-container">
        <p>The six demons have all joined together to form a formidable force. Lynx, Hermit, Butcher, Wasp, Widow and Shogun unite to prevent Shadow from sealing them away. Lynx, Butcher and Wasp attempt to intimidate Shadow, with Butcher discussing his plans for Shadow's corpse, Lynx stating that it has been a long time since their last encounter and Wasp pointing out that the odds are six to one.
Shadow battles all six demons in a row and proves to be greater than all of them combined. Hermit remarks that Shadow is too powerful and that he does not belong in their world because of his skills. Widow tells Shadow that this will not be their last encounter and begrudgingly congratulates him on his victory. Shogun is shocked once more and says that despite being the "most powerful warriors who ever lived" and yet they were still overwhelmed by Shadow.
Shadow then proceeds to use the seals and close the Gates of Shadows. As the Gates begin to shut, a powerful torrent of wind rushes towards them and drags May along with it. Shadow tries to catch her but she is whisked away inside the Gates just as they slam shut. A scene then shows Titan laughing malevolently.
</p>
      </div>
    </div>
  )
}

export default GatesOfShadows