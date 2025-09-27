import React from 'react'
import Boss_lynx from '../assets/Boss_lynx.webp'
import Boss_hermit from '../assets/Boss_hermit_.webp'
import Boss_butcher from '../assets/Boss_butcher.webp'
import Boss_wasp from '../assets/Boss_wasp.webp'
import Boss_widow from '../assets/Boss_widow.webp'
import Boss_shogun from '../assets/Boss_shogun.webp'
import { useNavigate } from 'react-router-dom'

const ActBoxes = () => {

    const navigate = useNavigate();
  return (
    <div>
        <div className="text-container">
            Check out the bosses below
        </div>
        <div className="act-boxes">
            
            <div className="act-box">
                <div className="act-box-image"><img src={Boss_lynx} alt="" /></div>
                <div className="act-box-text">
                    <h2>Act 1</h2>
                    <h1>Lynx</h1>
                    <button onClick={() => navigate('/acts/1')}>Explore</button>
                </div>
            </div>
            <div className="act-box">
                <div className="act-box-image"><img src={Boss_hermit} alt="" /></div>
                <div className="act-box-text">
                    <h2>Act 2</h2>
                    <h1>Hermit</h1>
                    <button onClick={() => navigate('/acts/2')}>Explore</button>
                </div>
            </div>
            <div className="act-box">
                <div className="act-box-image"><img src={Boss_butcher} alt="" /></div>
                <div className="act-box-text">
                    <h2>Act 3</h2>
                    <h1>Butcher</h1>
                    <button onClick={() => navigate('/acts/3')}>Explore</button>
                </div>
            </div>
            <div className="act-box">
                <div className="act-box-image"><img src={Boss_wasp} alt="" /></div>
                <div className="act-box-text">
                    <h2>Act 4</h2>
                    <h1>Wasp</h1>
                    <button onClick={() => navigate('/acts/4')}>Explore</button>
                </div>
            </div>
            <div className="act-box">
                <div className="act-box-image"><img src={Boss_widow} alt="" /></div>
                <div className="act-box-text">
                    <h2>Act 5</h2>
                    <h1>Widow</h1>
                    <button onClick={() => navigate('/acts/5')}>Explore</button>
                </div>
            </div>
            <div className="act-box">
                <div className="act-box-image"><img src={Boss_shogun} alt="" /></div>
                <div className="act-box-text">
                    <h2>Act 6</h2>
                    <h1>Shogun</h1>
                    <button onClick={() => navigate('/acts/6')}>Explore</button>
                </div>
            </div>
        </div>
    </div>
  )
}



export default ActBoxes