import { Link } from "react-router-dom";

const Navbar = () => {
  const navItems = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><a href="#menu">Menu</a></li>
      <li><a href="#best">Best Items</a></li>
      <li><a href="#reviews">Reviews</a></li>
      <li><a href="#contact">Contact</a></li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-md fixed top-0 z-50">
      <div className="navbar-start">
        <a className="text-2xl font-bold text-">☕ Coffee House</a>
      </div>
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navItems}</ul>
      </div>
    </div>
  );
};

export default Navbar;
