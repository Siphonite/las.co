import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            gsap.to('.menu-overlay', {
                y: 0,
                duration: 0.8,
                ease: 'power4.inOut'
            });
            gsap.fromTo('.menu-item',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power4.out', delay: 0.3 }
            );
        } else {
            gsap.to('.menu-overlay', {
                y: '-100%',
                duration: 0.8,
                ease: 'power4.inOut'
            });
        }
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-[6vw] py-8 flex justify-between items-center mix-blend-difference">
            <Link to="/" className="text-2xl font-bold tracking-tighter hover:opacity-70 transition-opacity">
                LASCO
            </Link>

            <div className="hidden md:flex gap-12 text-sm font-medium tracking-tight">
                <Link to="/work" className={`hover:opacity-70 transition-opacity ${location.pathname === '/work' ? 'opacity-100 underline decoration-accent underline-offset-4' : 'opacity-60'}`}>Work</Link>
                <Link to="/services" className={`hover:opacity-70 transition-opacity ${location.pathname === '/services' ? 'opacity-100 underline decoration-accent underline-offset-4' : 'opacity-60'}`}>Services</Link>
                <Link to="/about" className={`hover:opacity-70 transition-opacity ${location.pathname === '/about' ? 'opacity-100 underline decoration-accent underline-offset-4' : 'opacity-60'}`}>About</Link>
                <Link to="/contact" className={`hover:opacity-70 transition-opacity ${location.pathname === '/contact' ? 'opacity-100 underline decoration-accent underline-offset-4' : 'opacity-60'}`}>Contact</Link>
            </div>

            <button
                onClick={toggleMenu}
                className="md:hidden text-sm font-medium tracking-tight uppercase"
            >
                {isOpen ? 'Close' : 'Menu'}
            </button>

            {/* Menu Overlay */}
            <div className="menu-overlay fixed top-0 left-0 w-full h-screen bg-charcoal z-40 flex flex-col items-center justify-center -translate-y-full md:hidden">
                <div className="flex flex-col gap-8 text-center">
                    <Link to="/work" className="menu-item text-4xl font-bold tracking-tighter">Work</Link>
                    <Link to="/services" className="menu-item text-4xl font-bold tracking-tighter">Services</Link>
                    <Link to="/about" className="menu-item text-4xl font-bold tracking-tighter">About</Link>
                    <Link to="/contact" className="menu-item text-4xl font-bold tracking-tighter">Contact</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
