import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    `pb-1 ${
      isActive
        ? "border-2 border-white rounded-full px-6 py-1"
        : "border-2 border-transparent rounded-full px-6 py-1"
    }`;

  return (
    <header className="w-full bg-[#007668]/30 backdrop-blur-md rounded-b-4xl container mx-auto">
      <div className=" flex items-center justify-between px-40 py-3">
        {/* Logo */}
        <img src="/logo.png" alt="Finaya Logo" className="h-14 w-auto" />

        {/* Menu Links */}
        <nav className="hidden md:flex items-center gap-6 text-white text-lg">
          <NavLink to="/" className={linkClasses}>
            Buy
          </NavLink>
          <NavLink to="/sell" className={linkClasses}>
            Sell
          </NavLink>
          <NavLink to="/learn" className={linkClasses}>
            Learn
          </NavLink>
          <NavLink to="/insure" className={linkClasses}>
            Insure
          </NavLink>
          <NavLink to="/get-loan" className={linkClasses}>
            Get Loan
          </NavLink>
        </nav>

        {/* Contact Button */}
        <NavLink to="/contact">
          <button className="bg-white text-[#007668] px-4 py-3 font-medium rounded-full border border-2 border-[#007668] flex items-center gap-2">
            Contact Us <ArrowRight className="w-5 h-5" />
          </button>
        </NavLink>
      </div>
    </header>
  );
};

export default Navbar;
