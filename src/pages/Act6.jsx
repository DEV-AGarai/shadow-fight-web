import React from 'react'
import Corporal from '../assets/Corporal.webp'
import Captain from '../assets/Captain.webp'
import Major from '../assets/Major.webp'
import Colonel from '../assets/Colonel.webp'
import General from '../assets/General.webp'
import Shogun from '../assets/Boss_shogun.webp'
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
          <h2>Act 6</h2>
        <h1>Iron Reign</h1>
        <h2>Boss- Shogun</h2>
        </div>
        
        <div className="text-container">
          <p>Act VI: Iron Reign is the sixth act in Shadow Fight 2. Act VI comprises 6 modes of play: Tournament, Challenge, Gates of Shadows, Storyline fights, Survival, Duel.
Act VI is set in Ivory City. After Shadow defeats Shogun's first bodyguard, Corporal thinks Shadow is the "Prince" which ruled the Ivory City before he was assassinated by Shogun, which takes the place of his position. Shadow has to defeat Shogun and his 5 bodyguards along with a group of mercenaries to collect the Jade seal. Shadow fights them in the Burning Ivory City.
</p>
        </div>
        <h2>Boss</h2>
        <div className="boss">
          <img src={Shogun} alt="Lynx" />
          <h3>Shogun</h3>
        </div>
        <h2>Bodyguards</h2>
        <div className="bodyguards">
          <div className="bodyguard">
            <img src={Corporal} alt="Shin" />
            <h3>Corporal</h3>
          </div>
          <div className="bodyguard">
            <img src={Captain} alt="Brick" />
            <h3>Captain</h3>
          </div>
          <div className="bodyguard">
            <img src={Major} alt="Needle" />
            <h3>Major</h3>
          </div>
          <div className="bodyguard">
            <img src={Colonel} alt="Ghost" />
            <h3>Colonel</h3>
          </div>
          <div className="bodyguard">
            <img src={General} alt="Dandy" />
            <h3>General</h3>
          </div>
          
        </div>
        <h2>StoryLine</h2>
        <div className="text-container">
          <p>
            The group arrives in the great Ivory City. Sensei is alarmed to discover that it has been destroyed, burnt in a cursed fire. Suddenly, the group is approached by Corporal, the first of Shogun's official and elite bodyguards. Shadow defeats Corporal, and as a result is mistaken for the "Prince", the previous ruler of the city. The group is aware that Corporal has merely mistaken Shadow's identity, but play along nevertheless. Shadow is continually mistaken for the Prince by the entire hierarchy of Shogun's army. Most reveal their intense hatred for this "Prince", while some show concern for his safety, urging him to leave to save himself from Shogun.
After Shadow battles and defeats Shogun's next four bodyguards, he is faced with a far more difficult battle. Shogun orders General to use whatever resources he deems necessary to defeat Shadow and execute his associates. General deploys his best mercenary unit to fight Shadow but they are defeated. Then General himself steps forward and challenges Shadow but he too ends up losing. 
The path to Shogun clear, Shadow challenges the mighty warlord to a battle. Shogun has also mistaken Shadow's identity, taking him for the Prince like all of his warriors. The battle takes place in a scorched and arid landscape, in the heart of the burning city. Cursed flames engulf all buildings in sight and make the scene hazy, limiting visibility. Shadow is outmatched during the fight and, battling a powerful adversary, is unable to focus on the soldiers that appear to assist Shogun; as such he takes a few hits and is pushed around during the fight. However, despite being apparently outnumbered, he manages to outmatch his opponents and defeat the samurai warlord.
Shogun is devastated by his defeat in battle. He is in disbelief and denial. He re-emphasizes the importance of his empire and, still under the false impression that Shadow is a prince, reveals his fear that Shadow is going to claim the empire for his own. However, he manages to mask some of this fear by claiming that his followers would not submit to a "petty prince".
Shadow collects Shogun's jade seal and proceeds to the Gates of Shadows... but he and his friends discover closing them will not be so easy.

          </p>
        </div>

      </div>
    </div>
  )
}

export default Act1