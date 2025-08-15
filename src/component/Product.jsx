import React from 'react'
import { useNavigate } from 'react-router-dom';
const Product = () => {
  const navigate = useNavigate();
  const NavigateHandler = (name) => {
    navigate(`/product/details/${name}`);
  
  }
  return (
   <div>

    <div className='p-5'> 
    <h1 className='text-4xl font-thin mb-4 text-white'>Products</h1>
    <h3 className='text-2xl font-thin mb-3'>Product 1</h3>
    <button onClick={()=>NavigateHandler("Product 1")} className='bg-white text-black px-3 py-1 rounded'>See details</button>
    </div>

    <div className='p-5'> 
    <h1 className='text-4xl font-thin mb-4 text-white'>Products</h1>
    <h3 className='text-2xl font-thin mb-3'>Product 2</h3>
    <button onClick={()=>NavigateHandler("Product 2")} className='bg-white text-black px-3 py-1 rounded'>See details</button>
    </div>

    <div className='p-5'> 
    <h1 className='text-4xl font-thin mb-4 text-white'>Products</h1>
    <h3 className='text-2xl font-thin mb-3'>Product 3</h3>
    <button onClick={()=>NavigateHandler("Product 3")} className='bg-white text-black px-3 py-1 rounded'>See details</button>
    </div>

   </div>
  )
}

export default Product