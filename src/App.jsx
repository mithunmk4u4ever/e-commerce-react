import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UseStateSample from './components/UseStateSample'
import { myContext } from './components/context'
import { productData } from "./components/productData"
import { useState } from 'react'
import Home from './components/Home'
import Cart from './components/Cart'
import BrandwiseView from './components/BrandwiseView'
import Register from './components/Register'
import Login from './components/Login'


function App() {

  const [products, setProducts] = useState(productData)
  const [like, setLike] = useState([])
  const [cart, setCart] = useState([])
  const [user, setUser] = useState([])
  const [login, setLogin] = useState(false)


  const values = { products, setProducts, like, setLike, cart, setCart, user, setUser, login, setLogin }

  return (
    <>
      <myContext.Provider value={values}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/products/:brandname" element={<BrandwiseView />} />

          </Routes>
        </BrowserRouter>
      </myContext.Provider>
    </>
  )
}

export default App
