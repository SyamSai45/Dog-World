import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-4">

        {/* Logo - Refresh to Home */}
      <a className="navbar-brand brand-text" href="/">
        🐶 Dog World
      </a>

        {/* Navigation Links */}
        <ul className="flex gap-6 md:gap-8 text-sm md:text-base font-medium">

          <li className="nav-item">
            <a className="nav-link" href="#home">Home</a>
          </li>


          <li className="nav-item">
            <a className="nav-link" href="#aboutus ">AboutDogs</a>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#breeds">Breeds</a>
          </li>



          <li className="nav-item">
            <a className="nav-link" href="#contact ">Care Tips</a>
          </li>


          <li className="nav-item">
            <a className="nav-link" href="#contact ">Contact</a>
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;

