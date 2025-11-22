import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { HiOutlineShoppingCart } from "react-icons/hi";

export const Navbar = ({ count }) => {
  const [navbarBg, setNavbarBg] = useState(false);
  const location = useLocation();

  // Detect scroll + route change
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50 || location.pathname !== "/") {
        setNavbarBg(true);
      } else {
        setNavbarBg(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);

  return (
    <div>
      <nav className={`navbar navbar-expand-lg fixed-top ${navbarBg ? "navbar-dark shadow" : "bg-transparent"}`}style={{ backgroundColor: navbarBg ? "black" : "transparent" }}>
        <div className="container-fluid d-flex align-items-center justify-content-between">

          {/* LEFT - Logo */}
          <div className="d-flex align-items-center">
            <Link to="/">
              <img
                src="https://png.pngtree.com/png-vector/20230629/ourmid/pngtree-coffee-cafe-logo-vector-png-image_7340836.png"
                alt="logo"
                height="45"
              />
            </Link>
            <Link to="/" className="navbar-brand ms-2">
              Sip & Bite
            </Link>
          </div>

          {/* TOGGLER */}
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* CENTER MENU + RIGHT CART */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto gap-4">
              <li className="nav-item"><Link to="/about" className="nav-link">About</Link></li>
              <li className="nav-item"><Link to="/product" className="nav-link">Shop</Link></li>
              <li className="nav-item"><Link to="/contact" className="nav-link">Contact</Link></li>
            </ul>

            {/* RIGHT - Cart */}
            <Link to="/cart" className="nav-link position-relative me-3">
              <HiOutlineShoppingCart size={25} />
              {count > 0 && (
                <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                  {count}
                </span>
              )}
            </Link>
          </div>

        </div>
      </nav>

      <Outlet />
    </div>
  );
};
