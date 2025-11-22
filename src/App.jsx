import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './components/Home'
import { Navbar } from './components/Navbar'
import { Product } from './components/Product'
import { Cart } from './components/Cart'
import { Teavarieties } from "../src/components/Teavarieties"
import { Coffeevarieties } from './components/Coffeevarieties'
import { Freshjuices } from './components/Freshjuices'
import { Milkshakes } from './components/Milkshakes'
import { Snacks } from './components/Snacks'
import { Desserts } from './components/Desserts'
import { Icecreams } from './components/Icecreams'
import { Biscuits } from './components/Biscuits'
import { About } from './components/About'
import { Contact } from './components/Contact'

function App() {
  const [cart, setCart] = useState([])
  const count = cart.reduce((total, item) => total + item.count, 0);


  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route element={<Navbar count={cart.length}/>}>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/about' element = {<About></About>}></Route>
          <Route path='/product' element={<Product cart={cart} setCart={setCart}></Product>}></Route>
          <Route path='/cart' element={<Cart cart={cart} setCart={setCart} count={cart.length}></Cart>}></Route>
          <Route path='/tea' element = {<Teavarieties cart={cart} setCart={setCart}></Teavarieties>}> </Route>
          <Route path='/coffee' element = {<Coffeevarieties cart={cart} setCart={setCart}></Coffeevarieties>}></Route>
          <Route path='/juice' element = {<Freshjuices cart={cart} setCart={setCart}></Freshjuices>}></Route>
          <Route path='/milkshakes' element ={<Milkshakes cart={cart} setCart={setCart}></Milkshakes>}></Route>
          <Route path='/snacks' element = {<Snacks cart={cart} setCart={setCart}></Snacks>}></Route>
          <Route path='/desserts' element = {<Desserts cart={cart} setCart={setCart}></Desserts>}></Route>
          <Route path='/icecreams' element = {<Icecreams cart={cart} setCart={setCart}></Icecreams>}></Route>
          <Route path='/biscuits' element = {<Biscuits cart={cart} setCart={setCart}></Biscuits>}></Route>
          <Route path='/contact' element = {<Contact></Contact>}></Route>

          
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
