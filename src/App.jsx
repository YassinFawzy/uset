import { useState } from 'react'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Product from './pages/Product';

function App() {
  const [count, setCount] = useState(0)

  const products = [
    "/con_dry",
    "/con_bath",
    "/con_bath_sm",
    "/mag_par",
    "/mag_lot",
    "/mag_oil",
    "/mag_dry_oil",
    "/mag_bath",
    "/mag_mist",
    "/mag_bath_sm",
    "/mag_dry_oil_sm",
  ]

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        {products.map((path, index)=>(
          <Route path={path} element={<Product />}/>
        ))}
      </Routes>
    </>
  )
}

export default App
