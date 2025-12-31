import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="px-[6vw] py-24 bg-charcoal border-t border-white/5 max-w-[1600px] mx-auto w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-32">
                <div>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-8">
                        Let's build something <br /> meaningful together.
                    </h2>
                    <Link
                        to="/contact"
                        className="text-lg font-medium text-offwhite underline decoration-accent decoration-2 underline-offset-8 hover:opacity-70 transition-opacity"
                    >
                        Start a project
                    </Link>
                </div>
                <div className="grid grid-cols-2 gap-12 text-sm">
                    <div className="flex flex-col gap-4">
                        <span className="text-muted uppercase tracking-widest font-semibold text-xs">Navigation</span>
                        <Link to="/work" className="hover:text-accent transition-colors">Work</Link>
                        <Link to="/services" className="hover:text-accent transition-colors">Services</Link>
                        <Link to="/about" className="hover:text-accent transition-colors">About</Link>
                        <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-muted uppercase tracking-widest font-semibold text-xs">Social</span>
                        <a href="#" className="hover:text-accent transition-colors">Instagram</a>
                        <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-accent transition-colors">Behance</a>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-12 border-t border-white/5 gap-6 text-xs text-muted uppercase tracking-widest">
                <span>&copy; {new Date().getFullYear()} Lasco Studio. All rights reserved.</span>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-offwhite transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-offwhite transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
