import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Mainpage from './pages/Mainpage.jsx'
import { Routes, Route } from 'react-router-dom'
import Acts from './pages/Acts.jsx'
import GatesOfShadows from './pages/GatesOfShadows.jsx'
import Act1 from './pages/Act1.jsx'
import Act2 from './pages/Act2.jsx'
import Act3 from './pages/Act3.jsx'
import Act4 from './pages/Act4.jsx'
import Act5 from './pages/Act5.jsx'
import Act6 from './pages/Act6.jsx'


function App() {
  

  return (
    <Routes>
      <Route path='/' element={<Mainpage />} />
      <Route path='/acts' element={<Acts />} />
      <Route path='/acts/1' element={<Act1 />} />
      <Route path='/acts/2' element={<Act2 />} />
      <Route path='/acts/3' element={<Act3 />} />
      <Route path='/acts/4' element={<Act4 />} />
      <Route path='/acts/5' element={<Act5 />} />
      <Route path='/acts/6' element={<Act6 />} />
      <Route path='/gates-of-shadows' element={<GatesOfShadows />} />
    </Routes>
  )
}

export default App

    
