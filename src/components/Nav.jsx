import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo-final.svg';

const Nav = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Sobre', href: '#sobre' },
        { name: 'Trabalhos', href: '#trabalhos' },
        { name: 'Galeria', href: '#galeria' },
        { name: 'Quem somos', href: '#quemsomos' },
        { name: 'Contato', href: '#contato' }
    ];

    return (
        <>
            <nav
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    zIndex: 1000,
                    transition: 'all 0.3s ease',
                    backgroundColor: scrolled ? '#1A1A18F0' : 'transparent',
                    backdropFilter: scrolled ? 'blur(10px)' : 'none',
                    WebkitBackdropFilter: scrolled ? 'blur(10px)' : 'none',
                    borderBottom: scrolled ? '1px solid var(--ocre)' : '1px solid transparent',
                    padding: '1.5rem clamp(1.5rem, 8vw, 8rem)',
                }}
            >
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    <div style={{ flex: 1 }}>
                        <a href="#" style={{ display: 'flex', alignItems: 'center' }}>
                            <img
                                src={logo}
                                alt="Católé"
                                style={{ height: '32px', width: 'auto' }}
                                onError={(e) => {
                                    // Fallback until the user adds the SVG
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'block';
                                }}
                            />
                            <span style={{ display: 'none', fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 900, color: 'var(--creme)' }}>
                                CaTóLé
                            </span>
                        </a>
                    </div>

                    {/* Desktop Links */}
                    <div className="desktop-nav" style={{ display: 'flex', gap: '2rem' }}>
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '0.9rem',
                                    fontWeight: 500,
                                    color: 'var(--creme)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    transition: 'color 0.2s ease'
                                }}
                                onMouseEnter={(e) => (e.target.style.color = 'var(--ocre)')}
                                onMouseLeave={(e) => (e.target.style.color = 'var(--creme)')}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="mobile-menu-btn" style={{ display: 'none' }}>
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            style={{ background: 'none', border: 'none', color: 'var(--creme)', cursor: 'pointer', padding: 0 }}
                        >
                            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: 'fixed',
                            top: '72px',
                            left: 0,
                            width: '100%',
                            backgroundColor: 'var(--preto)',
                            borderBottom: '1px solid var(--ocre)',
                            zIndex: 999,
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '2rem clamp(1.5rem, 8vw, 8rem)',
                            gap: '1.5rem'
                        }}
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: '1.5rem',
                                    color: 'var(--creme)',
                                    textDecoration: 'none'
                                }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
        </>
    );
};

export default Nav;
