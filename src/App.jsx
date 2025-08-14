
import { Route } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import Home from './component/Home.jsx';
import About from './component/About.jsx';
import Product from './component/Product.jsx';
import Services from './component/Services.jsx';
import Nav from './component/Nav.jsx';
const App = () => {
  return (
    <div className="text-white bg-gray-800  w-screen h-screen">
      <Nav />
<Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} /> 
      <Route path="/product" element={<Product />} />
      <Route path="/services" element={<Services />} />

</Routes>
    </div>
  );
};

export default App;