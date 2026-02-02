import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import '../styles/Navbar.css'; // Updated import path

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand">GAL Couture</Link>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav__link is-active' : 'nav__link'}>
            Inicio
          </NavLink>
          <NavLink to="/create" className={({ isActive }) => isActive ? 'nav__link is-active' : 'nav__link'}>
            Crear
          </NavLink>
        </nav>
      </div>
    </header>
  );
}