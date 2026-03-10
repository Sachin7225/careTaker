import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Contact from './pages/Contact'
import BookCare from './pages/BookCare'

const App = () => {
  return (
    <div>
          <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/book-care' element={<BookCare/>} />
         
    </Routes>
    <Footer/>
    </div>
  )
}

export default App
