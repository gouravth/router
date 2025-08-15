import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from './component/Home.jsx';     
import About from './component/About.jsx';
import Product from './component/Product.jsx';
import Services from './component/Services.jsx';
import ProductDetails from './component/ProductDetails.jsx';
import ServicesDetails from './component/ServicesDetails.jsx';


const Mainroutes = () => {
  return (

<Routes>
  
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} /> 
      <Route path="/product" element={<Product />} />
       <Route path="/product/details/:name" element={<ProductDetails />} />
      <Route path="/services" element={<Services />}> 
      <Route path="/services/details" element={<ServicesDetails />} />
      </Route>

</Routes>

  )
}

export default Mainroutes