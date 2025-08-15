
import { NavLink } from "react-router-dom";
const Nav = () => {
  return (
    <div className="flex justify-center items-center gap-10 p-5 mb-2 bg-gray-900">
  <NavLink className={(e)=>(e.isActive ?"text-red-500": "")} to="/">Home</NavLink>
  <NavLink className={(e)=>(e.isActive ?"text-red-500": "")} to="/about">About</NavLink>
  <NavLink className={(e)=>(e.isActive ?"text-red-500": "")} to="/product">Product</NavLink>
  <NavLink className={(e)=>(e.isActive ?"text-red-500": "")} to="/services">Services</NavLink>
    </div>
  )
}

export default Nav;