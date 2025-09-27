import React from 'react'
import Boss_lynx from '../assets/Boss_lynx.webp'
import Boss_hermit from '../assets/Boss_hermit_.webp'
import Boss_butcher from '../assets/Boss_butcher.webp'
import Boss_wasp from '../assets/Boss_wasp.webp'
import Boss_widow from '../assets/Boss_widow.webp'
import Boss_shogun from '../assets/Boss_shogun.webp'

const ActBanner = () => {
  return (
    <>
        <div className="banner">
            <div className="slider" style={{'--quantity': 6}}>
                <div className="item" style={{'--position': 1}}><img src={Boss_shogun} alt="" /></div>
                <div className="item" style={{'--position': 2}}><img src={Boss_widow} alt="" /></div>
                <div className="item" style={{'--position': 3}}><img src={Boss_wasp} alt="" /></div>
                <div className="item" style={{'--position': 4}}><img src={Boss_butcher} alt="" /></div>
                <div className="item" style={{'--position': 5}}><img src={Boss_hermit} alt="" /></div>
                <div className="item" style={{'--position': 6}}><img src={Boss_lynx} alt="" /></div>
            </div>
        </div>
        <div class="content">
        <h1>Acts' Bosses</h1>
            
        </div>
    </>
  )
}

export default ActBanner