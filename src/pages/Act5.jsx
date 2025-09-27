import React from 'react'
import Irbis from '../assets/Irbis.webp'
import Wolf from '../assets/Wolf.webp'
import Capra from '../assets/Capra.webp'
import Bear from '../assets/Bear.webp'
import Puma from '../assets/Puma.webp'
import Widow from '../assets/Boss_widow.webp'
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
          <h2>Act 5</h2>
        <h1>The Greatest Temptation</h1>
        <h2>Boss- Widow</h2>
        </div>
        
        <div className="text-container">
          <p>Act V: The Greatest Temption is the fifth act in Shadow Fight 2. Act IV comprises 5 modes of play: Storyline fights, Tournament, Challenge, Survival, Duel. 
Act V is set in a province damaged heavily from a war. There are some ruined villages and many dead bodies, May even refers to this place as "slaughterhouse". Living in a snowy mountain is the fifth Demon, Widow, not affected by the ongoing war at all. She is a charmer with a power to mesmerize men. Once these men have been charmed and have fallen in love with Widow, they would literally do anything for her. The story then goes on where Shadow defeats her bodyguards and eventually battles her and wins, and she hands him the Orange Seal.
</p>
        </div>
        <h2>Boss</h2>
        <div className="boss">
          <img src={Widow} alt="Lynx" />
          <h3>Widow</h3>
        </div>
        <h2>Bodyguards</h2>
        <div className="bodyguards">
          <div className="bodyguard">
            <img src={Irbis} alt="Shin" />
            <h3>Irbis</h3>
          </div>
          <div className="bodyguard">
            <img src={Wolf} alt="Brick" />
            <h3>Wolf</h3>
          </div>
          <div className="bodyguard">
            <img src={Capra} alt="Needle" />
            <h3>Capra</h3>
          </div>
          <div className="bodyguard">
            <img src={Bear} alt="Ghost" />
            <h3>Bear</h3>
          </div>
          <div className="bodyguard">
            <img src={Puma} alt="Dandy" />
            <h3>Puma</h3>
          </div>
          
        </div>
        <h2>StoryLine</h2>
        <div className="text-container">
          <p>
            The party journeys on to Widow's lands. The area is torn with war and violence. Suddenly, Widow herself appears before the group. All of them are attracted to Widow except Shadow and May. Even Sensei feels attracted to her, but his years of martial training and discipline help him overcome the attraction. Sly is completely infatuated and buys precious jewels in a vain attempt to please her. Widow notes that there is something peculiar about Shadow, and says that she will keep an eye on them. May realizes that the area they are in is full of corpses, and describes it as a "slaughterhouse".
Then they venture upon Irbis, just one among the many who are madly in love with Widow. He challenges Shadow to prove himself a worthy suitor. A fight ensues, but Irbis loses and comes out of his trance. Dazed, he goes away. Then the party encounters Wolf. Wolf tells them of how he and his brothers were out hunting when Widow crossed their path. Wolf eliminated his two brothers in order to have a better chance with Widow. May states that the men (Widow's 'bodyguards') are only attacking them because they have been charmed.
The party crosses paths with all of Widow's suitors: Capra, an elderly warrior who believes that his experience is the key; Bear, a self-proclaimed watchdog for Widow; and Puma, who isn't a suitor but more of Widow's assistant. They also meet Outcast, a challenger armed with a Heavy Kusarigama. Shadow can choose to claim his weapon by defeating him, or ignore his challenge.
After Shadow overcomes Puma, the last of Widow's "bodyguards", the path to Widow is clear. Shadow, able to resist Widow's charm, engages her in combat. Widow proves to be tough just like all the other demons, being able to teleport and catch Shadow off guard. However, Shadow is ultimately victorious, and he claims Widow's seal as reward. The party then decides that they would not like to remain in Widow's province for it is depressing and an uncomfortable place to be in. They continues their journey onward towards Ivory City which is under the command of Shogun.

          </p>
        </div>

      </div>
    </div>
  )
}

export default Act1