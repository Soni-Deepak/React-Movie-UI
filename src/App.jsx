import React from 'react'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Favourites from './Pages/Favourites'
import Navbar from './components/Navbar'
import "./css/App.css"

const App = () => {
  return (
  <div>
    <Navbar />
     <main className='main-content' >
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/favourites' element={<Favourites/>} />
    </Routes>
   </main>
  </div>
  )
}

export default App
