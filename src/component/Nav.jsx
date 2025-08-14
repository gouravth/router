
import { Link } from "react-router-dom";
const Nav = () => {
  return (
    <div className="flex justify-center items-center gap-10 p-5 bg-gray-900">
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/product">Product</Link>
  <Link to="/services">Services</Link>
    </div>
  )
}

export default Nav;