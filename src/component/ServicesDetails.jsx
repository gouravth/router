import { useNavigate } from 'react-router-dom';

const ServicesDetails = () => {
 const navigate = useNavigate();
 
  return (
    <div >
     <h1 className='text-4xl mb-3 ont-thin  text-white'>More Services </h1>
     <h2 className='text-2xl mb-5 font-thin text-white'>Choose us...</h2>
     <button 
     onClick={() => navigate(-1)} 
     className='bg-white text-black rounded px-3 py-1'>
      Go Back
      </button>
    </div>
  )

}
export default ServicesDetails ;

 