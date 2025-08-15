import { Outlet, useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();
  return (
    <div className='p-5'>
      <h1 className='text-white text-3xl text-thin mb-2'>Services</h1>
      <button 
      onClick={() => navigate("/services/details")}
      className='bg-white text-black rounded px-3 py-1 mt-4'>
        More Details
        </button>
        <hr className="my-10"/>
        <Outlet />
    </div>
  )
}

export default Services;