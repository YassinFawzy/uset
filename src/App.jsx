import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Product from './pages/Product';
import KnowMore from './pages/KnowMore';

function App() {

  // const products = [
  //   "/con_dry",
  //   "/con_bath",
  //   "/con_bath_sm",
  //   "/mag_par",
  //   "/mag_lot",
  //   "/mag_oil",
  //   "/mag_dry_oil",
  //   "/mag_bath",
  //   "/mag_mist",
  //   "/mag_bath_sm",
  //   "/mag_dry_oil_sm",
  // ]

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/know-more' element={<KnowMore />} />
        {/* {products.map((path, index)=>(
          <Route key={index} path={path} element={<Product />}/>
        ))} */}
      </Routes>
    </>
  )
}

export default App
