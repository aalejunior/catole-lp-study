import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 600], [0, 200]);
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);

    const staggerBase = 0.2;

    return (
        <section
            style={{
                position: 'relative',
                minHeight: '100vh',
                backgroundColor: 'var(--preto)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8rem clamp(1.5rem, 8vw, 8rem) 4rem',
            }}
        >
            {/* Parallax Background / Pattern */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '60%',
                    height: '100%',
                    opacity: 0.15,
                    y,
                    background: 'radial-gradient(circle at right center, var(--ocre) 0%, transparent 60%)',
                    pointerEvents: 'none',
                }}
            >
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute' }}>
                    <defs>
                        <pattern id="diagonalHatch" width="20" height="20" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                            <line x1="0" y1="0" x2="0" y2="20" stroke="var(--creme)" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <circle cx="80%" cy="50%" r="40%" fill="url(#diagonalHatch)" />
                </svg>
            </motion.div>

            {/* Hero Content */}
            <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
                <motion.div
                    style={{ maxWidth: '1000px', opacity }}
                >
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: staggerBase }}
                        style={{
                            fontFamily: 'var(--font-heading)',
                            textTransform: 'uppercase',
                            color: 'var(--ocre)',
                            fontSize: 'clamp(0.875rem, 2vw, 1rem)',
                            letterSpacing: '0.1em',
                            fontWeight: 600,
                            marginBottom: '1.5rem',
                        }}
                    >
                        Produtora Audiovisual Independente
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: staggerBase + 0.15 }}
                        style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                            fontWeight: 600,
                            color: 'var(--creme)',
                            lineHeight: 1.1,
                            marginBottom: '2rem',
                            letterSpacing: '-0.02em',
                        }}
                    >
                        No dia-a-dia corrido, muita coisa <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400 }}>linda</span> passa batida, até o <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400 }}>artista</span> do seu bairro.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: staggerBase + 0.3 }}
                        style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                            color: 'var(--palha)',
                            fontWeight: 400,
                            maxWidth: '600px',
                            lineHeight: 1.6,
                            marginBottom: '3rem',
                        }}
                    >
                        A Católé transforma o cotidiano invisível em imagem e som — para que você que quer sentir, conheça e se reconheça.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: staggerBase + 0.45 }}
                    >
                        <a
                            href="#trabalhos"
                            className="hero-btn"
                            style={{
                                display: 'inline-block',
                                padding: '1rem 2rem',
                                backgroundColor: 'var(--ocre)',
                                color: 'var(--creme)',
                                fontFamily: 'var(--font-heading)',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                transition: 'all 0.3s ease',
                                border: '2px solid var(--ocre)',
                            }}
                        >
                            Ver produções →
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Hint */}
            <div style={{
                position: 'absolute',
                bottom: '2rem',
                left: 0,
                width: '100%',
                padding: '0 clamp(1.5rem, 8vw, 8rem)',
            }}>
                <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        style={{
                            width: '2px',
                            height: '60px',
                            backgroundColor: 'color-mix(in srgb, var(--creme) 20%, transparent)',
                            zIndex: 10,
                        }}
                    >
                        <div style={{ width: '100%', height: '50%', backgroundColor: 'var(--creme)' }} />
                    </motion.div>
                </div>
            </div>

            {/* Bottom Gradient Border */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    backgroundColor: 'var(--ocre)'
                }}
            />
            <style>{`
        .hero-btn:hover {
          background-color: transparent !important;
          color: var(--ocre) !important;
        }
      `}</style>
        </section>
    );
};

export default Hero;
