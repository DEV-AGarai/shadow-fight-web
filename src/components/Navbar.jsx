import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const Navbar = () => {
  return (
    <>
      <nav className='Navbar'>
        <div className="Navbar-title">Shadow Fight 2</div>
        <a href="/">Home</a>
        <a href="/acts">Acts</a>
        <a href="/gates-of-shadows">Gates of Shadows</a>
        <span></span>
    </nav>
    </>
    
  )
}

export default Navbar