import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#2C3E50' }}>
      <div className="container p-3 fw-bold text-uppercase">
        <NavLink className="navbar-brand text-white fw-bold text-uppercase" to="/">
          START FRAMEWORK
        </NavLink>

        <button
          className="navbar-toggler border-0 bg-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item mx-2">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? 'btn btn-success text-white px-3'
                    : 'nav-link text-white'
                }
              >
                About
              </NavLink>
            </li>
            <li className="nav-item mx-2">
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  isActive
                    ? 'btn btn-success text-white px-3'
                    : 'nav-link text-white'
                }
              >
                Portfolio
              </NavLink>
            </li>
            <li className="nav-item mx-2">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? 'btn btn-success text-white px-3'
                    : 'nav-link text-white'
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
