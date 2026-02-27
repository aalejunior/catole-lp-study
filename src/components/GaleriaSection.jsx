import React from 'react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

const GaleriaSection = () => {
    const items = [
        { id: 0, type: 'large', color: 'var(--preto)' },
        { id: 1, type: 'default', color: 'var(--ocre)' },
        { id: 2, type: 'default', color: '#333333' },
        { id: 3, type: 'default', color: '#222222' },
        { id: 4, type: 'default', color: 'var(--ocre)' },
        { id: 5, type: 'default', color: '#333333' },
        { id: 6, type: 'default', color: 'var(--ocre)' },
        { id: 7, type: 'large', color: 'var(--preto)' },
        { id: 8, type: 'default', color: 'var(--ocre)' },
        { id: 9, type: 'default', color: '#222222' }
    ];

    return (
        <section
            id="galeria"
            style={{
                backgroundColor: 'var(--creme)',
                padding: '8rem clamp(1.5rem, 8vw, 8rem)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}
        >
            <FadeIn>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <p
                        style={{
                            fontFamily: 'var(--font-heading)',
                            textTransform: 'uppercase',
                            color: 'var(--preto)',
                            opacity: 0.6,
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            fontSize: '0.875rem',
                            margin: '0 0 1rem 0'
                        }}
                    >
                        Nossa galeria
                    </p>
                    <h2
                        style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(2rem, 4vw, 3rem)',
                            color: 'var(--preto)',
                            fontWeight: 600,
                            letterSpacing: '-0.02em',
                            margin: 0
                        }}
                    >
                        Frames da nossa terra
                    </h2>
                </div>
            </FadeIn>

            <div
                className="galeria-grid"
                style={{
                    display: 'grid',
                    gap: '1.5rem',
                    width: '100%',
                    maxWidth: '1200px'
                }}
            >
                {items.map((item) => {
                    const spanClass = item.type === 'large' ? 'grid-item-large' : 'grid-item-default';

                    return (
                        <motion.div
                            key={item.id}
                            className={spanClass}
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                            style={{
                                backgroundColor: item.color,
                                position: 'relative',
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 10px 20px -5px rgba(0,0,0,0.1)'
                            }}
                        >
                            {/* Pattern Overlay */}
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 0, left: 0, right: 0, bottom: 0,
                                    backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 10px)',
                                    opacity: 0.5
                                }}
                            />
                            <span style={{ position: 'relative', zIndex: 1, fontFamily: 'var(--font-heading)', color: 'var(--branco)', opacity: 0.4, fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                                [ imagem ]
                            </span>
                        </motion.div>
                    );
                })}
            </div>

            <style>{`
        .galeria-grid {
          grid-template-columns: repeat(2, 1fr);
          grid-auto-rows: 160px;
        }
        
        @media (min-width: 768px) {
          .galeria-grid {
            grid-template-columns: repeat(4, 1fr);
            grid-auto-rows: 200px;
          }
          
          .grid-item-large {
            grid-column: span 2;
            grid-row: span 2;
          }
          
          .grid-item-default {
            grid-column: span 1;
            grid-row: span 1;
          }
        }
      `}</style>
        </section>
    );
};

export default GaleriaSection;
