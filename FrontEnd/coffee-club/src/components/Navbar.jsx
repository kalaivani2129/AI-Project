import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  // Toggle body scroll when mobile menu open
  const toggleMenu = () => {
    setOpen(!open);
    if (!open) {
      document.body.classList.add("show-mobile-menu");
    } else {
      document.body.classList.remove("show-mobile-menu");
    }
  };

  // Close menu on link click
  const closeMenu = () => {
    setOpen(false);
    document.body.classList.remove("show-mobile-menu");
  };

  return (
    <header>
      <nav className="navbar">
        <a href="#" className="nav-logo">
          <h2 className="logo-text">☕ Coffeine Club</h2>
        </a>

        <ul className="nav-menu">
          <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" className="nav-link" onClick={closeMenu}>About</a></li>
          <li><a href="#menu" className="nav-link" onClick={closeMenu}>Menu</a></li>
          <li><a href="#testimonials" className="nav-link" onClick={closeMenu}>Testimonials</a></li>
          <li><a href="#gallery" className="nav-link" onClick={closeMenu}>Gallery</a></li>
          <li><a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a></li>
        </ul>

        <button id="menu-open-button" onClick={toggleMenu}>
          <i className="fas fa-bars"></i>
        </button>

        {/* Close button for mobile */}
        {open && (
          <button id="menu-close-button" onClick={toggleMenu}>
            <i className="fas fa-times"></i>
          </button>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
