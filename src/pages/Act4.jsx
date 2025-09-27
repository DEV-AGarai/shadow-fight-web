import React from 'react'
import Kraken from '../assets/Kraken.webp'
import Cleaver from '../assets/Cleaver.webp'
import Shark from '../assets/Shark.webp'
import Bosun from '../assets/Bosun.webp'
import Whaler from '../assets/Whaler.webp'
import Wasp from '../assets/Boss_wasp.webp'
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
          <h2>Act 4</h2>
        <h1>Pirate Throne</h1>
        <h2>Boss- Wasp</h2>
        </div>
        
        <div className="text-container">
          <p>Act IV: Pirate Throne is the fourth act in Shadow Fight 2. Act IV comprises 5 modes of play: Storyline fights, Tournament, Challenge, Survival, Duel.
Act IV is set in a harbor port controlled by pirates. The Pirate King has been missing recently, and his role is taken by his daughter, Wasp, much to the pirates' suspicions. With Sly's help, Shadow reaches this port with May and Sensei in order to defeat her and retrieve the Seal. Shadow has to defeat Wasp and her 5 bodyguards to collect the Purple seal. Shadow battles them on a Pirate Ship.
          </p>
        </div>
        <h2>Boss</h2>
        <div className="boss">
          <img src={Wasp} alt="Lynx" />
          <h3>Wasp</h3>
        </div>
        <h2>Bodyguards</h2>
        <div className="bodyguards">
          <div className="bodyguard">
            <img src={Kraken} alt="Shin" />
            <h3>Kraken</h3>
          </div>
          <div className="bodyguard">
            <img src={Cleaver} alt="Brick" />
            <h3>Cleaver</h3>
          </div>
          <div className="bodyguard">
            <img src={Shark} alt="Needle" />
            <h3>Shark</h3>
          </div>
          <div className="bodyguard">
            <img src={Bosun} alt="Ghost" />
            <h3>Bosun</h3>
          </div>
          <div className="bodyguard">
            <img src={Whaler} alt="Dandy" />
            <h3>Whaler</h3>
          </div>
          
        </div>
        <h2>StoryLine</h2>
        <div className="text-container">
          <p>
            Sly is not pleased to see the trio again but he allows them to sail with him. During the journey Sensei asks Sly about their destination. Sly says that the area was governed by the Pirate King who disappeared a while back and that now his daughter Wasp has succeeded him. Rumor has it that Wasp wears a magical amulet which brings luck to its owner. May says that the amulet sounds similar to what they are looking for. Sly responds that getting to Wasp would not be easy since she has gone into hiding. Sly then adds that it his not his business and apparently opts out of their company.
The trio meets Kraken, a supporter of New Blood. The New Blood is a group composed of several members of Wasp's crew who are rebelling against her authority. In fact, Bosun and Whaler are the only crew members loyal to Wasp. Kraken claims the trio's ship in the name of New Blood which leads to a fight between Shadow and Kraken. When Kraken is defeated, he taunts Shadow by questioning how much further he will get in his quest. Bosun emerges, and says that Wasp could use a fighter like Shadow. He says that if Shadow takes care of the New Blood members Wasp will make him rich.
Shadow meets another New Blood member, Cleaver. Cleaver is enraged about how Wasp took over after the Pirate King vanished. He accuses her of having something to do with his disappearance, and tells Shadow not to trust her. Shadow then meets Shark after beating Cleaver. Shark assumes that Shadow was sent by Wasp's loyal henchmen and declares that she will defeat Shadow. However when she is beaten she says that the strength and skill of his level belongs with the New Blood. She accuses Shadow of supporting Wasp and her apparent lies.
Shadow then reaches Bosun, one of Wasp's loyal henchmen. Bosun tells them that Wasp was on the verge of giving them an audience, until she caught Shadow in the company of Sly who had been selling weapons to New Blood. Sensei questions Sly, but Sly begs that they "help a friend out" so Shadow engages Bosun in combat. When Bosun is defeated, he says that it is because of people like Sly that they are losing the war against New Blood. Shadow then reaches Whaler, the final henchman of Wasp. Whaler tells them that he did a lot of work to keep Wasp safe and that Shadow is just "another mess [for him] to clean up". When Shadow defeats Whaler, the latter insults Wasp and says that if the Pirate King were still around no such drama would be happening.
Shadow finally reaches Wasp who reveals that Shadow's actions (taking down New Blood) have been helping her all along. She discloses how, thanks to him, she is now the only powerful member left. No one can compete with her now that all those who opposed her have been defeated. Wasp fights Shadow and it is a fierce battle. Wasp's enchanted armor is a hindrance to Shadow in the beginning, but he overcomes that. However, shortly thereafter Shadow faces Wasp's completely unique ability. She leaps onto a mast and a pair of wings sprout from her back. She then takes off, flying in a horizontal straight line and slashes her Naginata through Shadow, which is a deadly attack. However despite all of Wasp's powers Shadow emerges victorious.
Wasp realizes the severity of what she has done. She realizes that she had been blind and that her betrayal of The Pirate King was a terrible mistake. She reveals that it was Widow who had convinced her that by betraying the Pirate King, Wasp could make everyone bow to her and show them that women should be the ones in charge, and not men. Wasp then surrenders her seal to Shadow.
Sensei, intrigued by the information Wasp leaked about Widow, encourages Shadow and May to continue their journey and see if she is a worthy adversary.

          </p>
        </div>

      </div>
    </div>
  )
}

export default Act1