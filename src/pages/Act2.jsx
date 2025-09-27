import React from 'react'
import Hermit from '../assets/Boss_hermit_.webp'
import Dragon from '../assets/Dragon.webp' 
import Buffalo from '../assets/Buffalo.webp'
import Mantis from '../assets/Mantis.webp'
import Tiger from '../assets/Tiger.webp'
import Crane from '../assets/Crane.webp'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Navbar from '../components/Navbar'

const Act2 = () => {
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
          <h2>Act 2</h2>
        <h1>Secret Path</h1>
        <h2>Boss- Hermit</h2>
        </div>
        
        <div className="text-container">
          <p>Act II: Secret Path is the second Act in Shadow Fight 2. It has 5 modes of play: Storyline fights, Tournament, Challenge, Survival, Duel,
            Act II is set in a town that is known for its fighting schools, which also includes the school of Hermit, the second demon boss. Sensei tells Shadow that he is worried about his disciple, who has left to try the new schools in this town, but he has not heard any news from him. Shadow and Sensei, accompanied by May, come to this town to find his apprentice.
          </p>
        </div>
        <h2>Boss</h2>
        <div className="boss">
          <img src={Hermit} alt="Hermit" />
          <h3>Hermit</h3>
        </div>
        <h2>Bodyguards</h2>
        <div className="bodyguards">
          <div className="bodyguard">
            <img src={Dragon} alt="Shin" />
            <h3>Dragon</h3>
          </div>
          <div className="bodyguard">
            <img src={Buffalo} alt="Brick" />
            <h3>Buffalo</h3>
          </div>
          <div className="bodyguard">
            <img src={Mantis} alt="Needle" />
            <h3>Mantis</h3>
          </div>
          <div className="bodyguard">
            <img src={Tiger} alt="Ghost" />
            <h3>Tiger</h3>
          </div>
          <div className="bodyguard">
            <img src={Crane} alt="Dandy" />
            <h3>Crane</h3>
          </div>
          
        </div>
        <h2>StoryLine</h2>
        <div className="text-container">
          <p>
            Sensei praises Shadow for his victory. Then he tells the group about his disciple who left to try the new schools in the next town. He says that the town is known for its fighting academies and the group travels there. However, when they reach the town Sensei finds the academies in ruins and is distressed. He is shocked to find that there is only one functional fighting school there which is being run by a man called Hermit.
Shadow fights Hermit's disciple Dragon. Dragon reveals his malevolent intentions and his reasons for training under Hermit. However when he is defeated, Dragon is humbled and seems to give up his plans. Shadow continues to participates in new tournaments and challenges regularly to accumulate funds in order to purchase devastating equipment and weapons.
He also defeats more and more of Hermit's disciples, all the while learning more about Hermit, his school, his teachings and the disciples themselves. Shadow and team also encounter Sly, a shady character who offers to sell them the secret to Hermit's power. Regardless of whether or not Shadow buys the "secret" he will find out that Hermit uses arcane battle magic which is even more powerful than that of the much greater demons.
Shadow finally meets Crane, Sensei's old disciple who is now training under Hermit in hopes of learning the secrets to his power. Sensei is shattered upon finding out what Crane has done. When Shadow bests Crane in a fight, the latter comes to his senses and apologizes to Sensei.
At last, Shadow meets Hermit himself. Hermit invites Shadow to do battle against him and test his skills. During the fight, Hermit holds back initially but when Shadow shows his talent, Hermit immediately steps up his game, using extremely advanced techniques. Hermit then introduces his legendary magic, firing electric bolts and water blasts. He also unleashes his own self-controlled thunderstorm which makes lightning zap the ground.
Shadow, however, still manages to defeat Hermit. Hermit is impressed and negotiates with Shadow. He asks Shadow to visit the next town, battle the band of outlaws there, and eliminate their leader - who is none other than the murderer Butcher. He states that Butcher is after him, trying to discover the secret to his combat prowess. Shadow now unlocks the use of magic.

          </p>
        </div>

      </div>
    </div>
  )
}

export default Act2