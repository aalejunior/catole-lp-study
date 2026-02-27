import React from 'react';
import FadeIn from './FadeIn';

const SobreSection = () => {
    return (
        <section
            id="sobre"
            style={{
                backgroundColor: 'var(--branco)',
                padding: '8rem clamp(1.5rem, 8vw, 8rem)',
            }}
        >
            <div
                className="sobre-grid"
                style={{
                    display: 'grid',
                    gap: '4rem',
                    alignItems: 'center',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}
            >
                {/* Placeholder Imagem Esquerda */}
                <FadeIn direction="right">
                    <div
                        style={{
                            width: '100%',
                            aspectRatio: '4/5',
                            backgroundColor: 'var(--creme)',
                            borderBottom: '6px solid var(--ocre)',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)'
                        }}
                    >
                        {/* Hachura overlay */}
                        <div
                            style={{
                                position: 'absolute',
                                top: 0, left: 0, right: 0, bottom: 0,
                                backgroundImage: 'repeating-linear-gradient(45deg, var(--ocre) 0, var(--ocre) 1px, transparent 1px, transparent 10px)',
                                opacity: 0.1
                            }}
                        />
                        <span style={{ fontFamily: 'var(--font-heading)', color: 'var(--ocre)', opacity: 0.6, fontSize: '0.9rem', letterSpacing: '0.1em' }}>
                            [ imagem ]
                        </span>
                    </div>
                </FadeIn>

                {/* Texto Direita */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <FadeIn delay={0.1}>
                        <p
                            style={{
                                fontFamily: 'var(--font-heading)',
                                textTransform: 'uppercase',
                                color: 'var(--ocre)',
                                fontWeight: 600,
                                letterSpacing: '0.1em',
                                fontSize: '0.875rem'
                            }}
                        >
                            O que nos move
                        </p>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <h2
                            style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'clamp(2rem, 4vw, 3rem)',
                                color: 'var(--preto)',
                                fontWeight: 600,
                                lineHeight: 1.1,
                                letterSpacing: '-0.02em',
                                margin: 0
                            }}
                        >
                            A Católé existe para <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400 }}>registrar</span>, recolher e valorizar a cultura regional.
                        </h2>
                    </FadeIn>

                    <FadeIn delay={0.3}>
                        <p
                            style={{
                                fontFamily: 'var(--font-body)',
                                fontSize: '1.1rem',
                                color: '#4A4A46',
                                lineHeight: 1.7,
                                margin: 0
                            }}
                        >
                            Acreditamos nas histórias dos nossos locais, nas memórias esquecidas e nos movimentos que desafiam o silêncio. Veja o talento dessa nossa Paraíba. Com arte e cuidado, produzimos documentários e conteúdos que conectam tradição, identidade e transformação social.
                        </p>
                    </FadeIn>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '2rem', marginTop: '1rem' }}>
                        {[
                            { num: '12+', text: 'Produções' },
                            { num: '5', text: 'Anos de história' },
                            { num: '∞', text: 'Histórias para contar' },
                        ].map((stat, i) => (
                            <FadeIn delay={0.4 + (i * 0.1)} key={i}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: 'var(--ocre)', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.03em' }}>{stat.num}</span>
                                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', color: 'var(--preto)', fontWeight: 500 }}>{stat.text}</span>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
        @media (min-width: 768px) {
          .sobre-grid {
            grid-template-columns: 1fr 1.2fr;
          }
        }
      `}</style>
        </section>
    );
};

export default SobreSection;
