

import React from 'react'
import { Routes ,Route} from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'

 const App = () => {
 

  return (
    <div className='bg-[#0f172a] text-white' >
      <Navbar />
      
      <Routes>
        <Route path='/' element={<Home />} />

        
      </Routes>
      
    </div>
  )
}

export default App
