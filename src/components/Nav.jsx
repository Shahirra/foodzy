import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useSelector } from "react-redux";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  //Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart.items);
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-orange-600 font-semibold"
      : "text-gray-700 hover:text-orange-600 transition";

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2">
            <img
              src="/logo.png"
              alt="Foodzy Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="text-2xl font-bold font-serif text-orange-600">
              Foodzy
            </span>
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/menu" className={navLinkClass}>Menu</NavLink>
            <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact Us</NavLink>
          </div>

          {/* Right Side (Desktop): Login + Cart */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink
              to="/login"
              className="text-sm font-medium text-orange-600 px-4 py-2 rounded hover:bg-orange-50 transition"
            >
              Login
            </NavLink>
            <NavLink
              to="/cart"
              className="relative text-orange-600 hover:text-orange-700"
            >
              <FiShoppingCart className="text-2xl" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartItemCount}
                </span>
              )}
            </NavLink>
          </div>

          {/* Mobile (Cart + Hamburger) */}
          <div className="md:hidden flex items-center space-x-4">
            <NavLink to="/cart" className="relative text-orange-600 hover:text-orange-700">
              <FiShoppingCart className="text-2xl" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartItemCount}
                </span>
              )}
            </NavLink>
            <button onClick={toggleMenu} className="text-orange-600 focus:outline-none">
              {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 py-4 shadow flex flex-col space-y-4">
          <NavLink to="/" className={navLinkClass} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/menu" className={navLinkClass} onClick={closeMenu}>
            Menu
          </NavLink>
          <NavLink to="/about" className={navLinkClass} onClick={closeMenu}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={closeMenu}>
            Contact Us
          </NavLink>

          <div className="flex items-center justify-between">
            <NavLink
              to="/login"
              className="text-sm font-medium text-orange-600 hover:underline"
              onClick={closeMenu}
            >
              Login
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Nav;
