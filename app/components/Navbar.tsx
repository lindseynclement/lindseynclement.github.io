'use client';
import { useState } from 'react';


const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <header className="navbar">
            <div className="navbar-container">
                <ul className="navbar-links">
                    <li><a href="/" className="navbar-links">Home</a></li>
                    <li><a href="/about-me" className="navbar-links">About Me</a></li>
                    <li><a href="/mywork" className="navbar-links">My Work</a></li>
                    <li><a href="/services" className="navbar-links">Services</a></li>
                    <li><a href="/contact" className="navbar-links">Contact</a></li>
                </ul>
            </div>
            <div className="hamburger-menu" onClick={() => setMenuOpen(!menuOpen)}>
                <div></div>
                <div></div>
                <div></div>
            </div>
        </header>
    );
    };
export default Navbar;