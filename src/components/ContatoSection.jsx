import React from 'react';
import { Instagram, Youtube } from 'lucide-react';
import FadeIn from './FadeIn';

const ContatoSection = () => {
    return (
        <section
            id="contato"
            style={{
                backgroundColor: 'var(--preto)',
                padding: '8rem clamp(1.5rem, 8vw, 8rem)',
                display: 'flex',
                justifyContent: 'center'
            }}
        >
            <FadeIn delay={0.1} style={{ width: '100%', maxWidth: '1200px' }}>
                <div style={{
                    padding: 'clamp(3rem, 6vw, 5rem) 0',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    width: '100%',
                }}>
                    {/* Left Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <p style={{ fontFamily: 'var(--font-heading)', color: 'var(--creme)', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: 500 }}>
                            Chama a gente!
                        </p>
                        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: 'var(--branco)', fontWeight: 600, margin: '0 0 1.5rem 0', letterSpacing: '-0.02em' }}>
                            Converse com a Católé.
                        </h2>
                        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--palha)', lineHeight: 1.6, margin: 0, maxWidth: '400px' }}>
                            Quer colaborar, apoiar ou exibir nossos filmes?
                            Escreva para nós e torne-se parte dessa rede
                            de criação e resistência.
                        </p>
                    </div>

                    {/* Right Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2rem', paddingLeft: 'clamp(0px, 4vw, 3rem)' }}>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', textDecoration: 'none', color: 'var(--ocre)', transition: 'opacity 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.opacity = 0.8} onMouseLeave={(e) => e.currentTarget.style.opacity = 1}>
                            <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--ocre)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--preto)' }}>
                                <Instagram size={24} />
                            </div>
                            <span style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.95rem' }}>Instagram</span>
                        </a>

                        <a href="https://youtube.com/watch?v=a28u-VwYNK8" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', textDecoration: 'none', color: 'var(--ocre)', transition: 'opacity 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.opacity = 0.8} onMouseLeave={(e) => e.currentTarget.style.opacity = 1}>
                            <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--ocre)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--preto)' }}>
                                <Youtube size={24} />
                            </div>
                            <span style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.95rem' }}>Youtube</span>
                        </a>
                    </div>
                </div>
            </FadeIn>
        </section>
    );
};

export default ContatoSection;
