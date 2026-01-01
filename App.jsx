import React from 'react'
import Contact from './componant/contact'
import ProductList from './componant/ProductList'
import Details from './componant/ditails'
import About from './componant/about'
import NotFound from './componant/notfound'
import Navbar from './componant/Navbar'
import Footer from './componant/footer'
import Home from './componant/Home'
import { Routes ,Route } from 'react-router-dom'


function App() {
  return (
  <>
<Navbar />
<div className="container mt-4">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/products" element={<ProductList />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="*" element={<NotFound />} />
  <Route path="/details/:id" element={<Details />} />
</Routes>
 
</div>
<Footer />
</>
  )
}

export default App