import React from 'react'
import  Shin from '../assets/Shin.webp'
import Brick from '../assets/Brick.webp'
import Needle from '../assets/Needle.webp'
import Ghost from '../assets/Ghost.webp'
import Dandy from '../assets/Dandy.webp'
import Lynx from '../assets/Boss_lynx.webp'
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
          <h2>Act 1</h2>
        <h1>Hero Reborn</h1>
        <h2>Boss- Lynx</h2>
        </div>
        
        <div className="text-container">
          <p id="text-1">This is the first act in Shadow Fight 2. It comprises 5 modes of play: Tournaments, Storyline fights, Survival, Duel, and Old Wounds, the Special Edition exclusive.
              Act I is set in a small town. Shadow comes there after he had opened the Gates of Shadows and lost his flesh and soul, becoming a mere silhouette of his former self. In there, he meets Sensei and May. They accompany Shadow on his quest to collect the demon seals, in hope of closing the gates he opened and restoring his human form.
          </p>
        </div>
        <h2>Boss</h2>
        <div className="boss">
          <img src={Lynx} alt="Lynx" />
          <h3>Lynx</h3>
        </div>
        <h2>Bodyguards</h2>
        <div className="bodyguards">
          <div className="bodyguard">
            <img src={Shin} alt="Shin" />
            <h3>Shin</h3>
          </div>
          <div className="bodyguard">
            <img src={Brick} alt="Brick" />
            <h3>Brick</h3>
          </div>
          <div className="bodyguard">
            <img src={Needle} alt="Needle" />
            <h3>Needle</h3>
          </div>
          <div className="bodyguard">
            <img src={Ghost} alt="Ghost" />
            <h3>Ghost</h3>
          </div>
          <div className="bodyguard">
            <img src={Dandy} alt="Dandy" />
            <h3>Dandy</h3>
          </div>
          
        </div>
        <h2>StoryLine</h2>
        <div className="text-container">
          <p>
            Shadow was formerly a very powerful combatant. His arrogance led him to defy the rules established by his ancestors and he opened the Gates of Shadows, freeing the demons who had been sealed within it. Upon doing so, he quickly realized his mistake but it was already too late and he lost his flesh and soul to the demons, becoming a mere "shadow" of his former self, sans any physical body. 
Prelude
After losing his body, Shadow returns to his native village where his Sensei also resides. Sensei mocks him for being "vain" and blames his arrogance and brashness for his current predicament. He decides to test Shadow to see what remains of his combat abilities. He trials Shadow against a punching bag, and from a glance concludes that Shadow still retains some of his fighting potential. Then Sensei tests Shadow against Kenji, his other disciple. Shadow is victorious, and Sensei commends him.
Sensei then suggests that Shadow challenge the demon Lynx for his seal. Lynx, however, pits him against his first bodyguard, Shin, saying that Shadow must defeat all his bodyguards before he can challenge him.
The Order
When Shadow successfully defeats Shin he meets a major character in the story - May. From this point onwards, May accompanies Shadow and Sensei on their quest to collect the demon seals. May also introduces Shadow to tournaments and survival, which he uses to earn money to fund his arsenal of weapons and armor. Shadow also learns about the criminal organization, the Order, being headed by Lynx. Shadow then defeats each of Lynx's bodyguards (Duels are unlocked upon defeating the second bodyguard), learning more and more about the Order and its members with each battle. He also fights Trickster, a talented fighter who gives up his Nunchacku if Shadow manages to best him in combat.
By this time, Shadow is ready to fight Lynx. The battle occurs at night time on a rooftop. Lynx invites Shadow to join the Order, but Shadow declines and insists a fight take place. The fight against Lynx however is a challenging one forcing Shadow to stay within close range, as Lynx uses ranged weapons which are unavailable for the player at that time. Shadow defeats Lynx, and Lynx becomes fearful of losing control of the Order. But when he realizes that Shadow only seeks the seal, he surrenders it and leaves. Shadow then unlocks the use of ranged weapons.

          </p>
        </div>

      </div>
    </div>
  )
}

export default Act1