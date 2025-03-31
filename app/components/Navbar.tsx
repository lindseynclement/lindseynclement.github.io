'use client';
import Link from 'next/link';
import { useState } from 'react';
import "../global.css";


const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <header className="navbar">
            <div className="navbar-container">
                <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
                    <Link href="/" className="navbar-links">Home</Link>
                    <Link href="/about-me" className="navbar-links">About Me</Link>
                    <Link href="/recent-work" className="navbar-links">Projects</Link>
                    <Link href="/services" className="navbar-links">Services</Link>
                    <Link href="/contact" className="navbar-links">Contact</Link>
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