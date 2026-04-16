import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cart from './pages/Cart'
import View from './pages/View'
import WishList from './pages/Wishlist'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/view/:id" element={<View />} />
        <Route path='/wishlist' element={<WishList />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App