import React from 'react'
import  Bird from '../assets/Bird.webp'
import Rhino from '../assets/Rhino.webp'
import Bull from '../assets/Bull.webp'
import Redhead from '../assets/Red Head.webp'
import Reaper from '../assets/Kraken.webp'
import Butcher from '../assets/Boss_butcher.webp'
import '../styles/Act1.css'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Navbar from '../components/Navbar'

 
const Act1 = () => {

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
      <div className="Act1">
        <div>
          <h2>Act 3</h2>
        <h1>Trail of Blood</h1>
        <h2>Boss- Butcher</h2>
        </div>
        
        <div className="text-container">
          <p>Act III: Trail of Blood is the third act in Shadow Fight 2. Act III comprises 5 modes of play: Storyline fights, Tournament, Challenge, Survival, Duel.
Act III is set in a town near the sea, after Shadow beats Hermit and gets his magic power. Shadow, May, and Sensei move on to the town to beat the next demon boss, Butcher. Shadow has to defeat Butcher and his 5 bodyguards to collect the Red Seal. Shadow fights them in a Deserted Bandit Camp.

          </p>
        </div>
        <h2>Boss</h2>
        <div className="boss">
          <img src={Butcher} alt="Lynx" />
          <h3>Butcher</h3>
        </div>
        <h2>Bodyguards</h2>
        <div className="bodyguards">
          <div className="bodyguard">
            <img src={Bird} alt="Shin" />
            <h3>Bird</h3>
          </div>
          <div className="bodyguard">
            <img src={Rhino} alt="Brick" />
            <h3>Rhino</h3>
          </div>
          <div className="bodyguard">
            <img src={Bull} alt="Needle" />
            <h3>Bull</h3>
          </div>
          <div className="bodyguard">
            <img src={Redhead} alt="Ghost" />
            <h3>Redhead</h3>
          </div>
          <div className="bodyguard">
            <img src={Reaper} alt="Dandy" />
            <h3>Reaper</h3>
          </div>
          
        </div>
        <h2>StoryLine</h2>
        <div className="text-container">
          <p>
            The three companions journey onwards. They follow Hermit's instructions and reach the next town where they meet a girl, Bird, wandering around at night time. Sensei wonders what she is doing roaming the streets in the middle of the night. Bird greets them and volunteers to show them around town. Sensei becomes very suspicious of her behaviour however May insists that Bird is simply being "friendly". Bird then takes them to a deserted area of the town where she suddenly turns hostile and attacks. Bird is fought and defeated.
The trio becomes aware of the gang Hermit mentioned. They learn that Bird is one of the members of the gang. As Shadow becomes stronger and stronger by fighting the tournament fighters and completing challenges in the town, he takes down the gang members one by one. Each gang member reveals a bit of information about themselves and their relationship with Butcher. They reveal that some members were raised by Butcher from childhood. They also say that one of the members was apparently saved as an orphan by Butcher. They also reveal that Butcher is a murderer and that in fact he was the one responsible for the the murder of the orphan's parents. He then seemingly rescued the orphan and trained him to be one of his own servants.
Sensei is disgusted and says that Butcher's group was much worse-it was not a gang but basically a private army. Shadow then faces Butcher. Butcher gloats that he made the gang members strong by sharing his teachings with them. He reveals his beliefs that the gift of violence is the key to strength, and that is why he has taught his gang members that way. The fight begins. When Shadow proves to be a tough adversary Butcher unleashes his stronger attacks such as his shockwave-generating ground slam and advanced magic spells. However, ultimately, Butcher too is defeated.
Shadow collects Butcher's seal. The three companions are then forced to continue on their journey. Their path leads across water for which they require a boat. May recalls that Sly had said he had a boat waiting for him in the harbor earlier, and suggests that they should hurry and catch him before he leaves.

          </p>
        </div>

      </div>
    </div>
  )
}

export default Act1