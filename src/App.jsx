
import './App.css'
import { Routes ,Route } from 'react-router-dom'
import Products from './pages/Products';
import View from './pages/View'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import PageNotFound from './pages/PageNotFound'
import Footer from './components/Footer'




function App() {

  

  return (

    <>
    
    <Routes>
<Route  path='/' element={<Products/>}/>
<Route  path='/wishlist' element={<Wishlist/>}/>
<Route  path='/cart' element={<Cart/>}/>
<Route  path='/products/:id' element={<View/>}/>
<Route  path='pagenotfound' element={<PageNotFound/>}/>


    </Routes>
    <Footer/>
    </>
  )
}

export default App
