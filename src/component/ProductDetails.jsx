import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
const ProductDetails = () => {
 const navigate = useNavigate();
 const param = useParams();

  return (
    <div className='p-5'>
     <h1 className='text-4xl mb-3 ont-thin  text-white'>{param.name}</h1>
     <h2 className='text-2xl mb-5 font-thin text-white'>Product Details ...</h2>
     <button 
     onClick={() => navigate(-1)} 
     className='bg-white text-black rounded px-3 py-1'>
      Go Back
      </button>
    </div>
  )

}
export default ProductDetails

 