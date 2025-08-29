import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Avatars from './components/Avatars'
import Avatars1 from './components/Avatars1'
import Avatars2 from './components/Avatars2'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/Avatars3" replace />} />
        <Route path="/Avatars3" element={<Avatars />} />
        <Route path="/Avatars1" element={<Avatars1 />} />
        <Route path="/Avatars2" element={<Avatars2 />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
