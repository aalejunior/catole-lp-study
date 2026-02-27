import React from 'react';
import FadeIn from './FadeIn';

const QuemSomosSection = () => {
    const equipe = [
        { nome: 'Jorge Silva', funcao: 'Diretor' },
        { nome: 'Daniel Alencar', funcao: 'Produtor' },
        { nome: 'Alexandre Junior', funcao: 'Editor e designer' }
    ];

    return (
        <section
            id="quemsomos"
            style={{
                backgroundColor: 'var(--branco)',
                padding: '8rem clamp(1.5rem, 8vw, 8rem)',
            }}
        >
            <div
                className="quem-grid"
                style={{
                    display: 'grid',
                    gap: '4rem',
                    alignItems: 'center',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}
            >
                {/* Texto Esquerda (no desktop) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', order: 2 }}>
                    <FadeIn>
                        <h2
                            style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'clamp(2rem, 4vw, 3rem)',
                                color: 'var(--preto)',
                                fontWeight: 600,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.1,
                                margin: 0
                            }}
                        >
                            Somos um grupo diverso de realizadores, músicos e artistas que acreditam no <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400 }}>poder das histórias locais</span>.
                        </h2>
                    </FadeIn>

                    <FadeIn delay={0.1}>
                        <p
                            style={{
                                fontFamily: 'var(--font-body)',
                                fontSize: '1.1rem',
                                color: '#4A4A46',
                                lineHeight: 1.7,
                                margin: 0
                            }}
                        >
                            A Católé não é feita de uma só voz. Reunimos olhares distintos, vindos do coração do Nordeste, para construir narrativas que emocionam e documentam a passagem do tempo na nossa região.
                        </p>
                    </FadeIn>

                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                        {equipe.map((membro, i) => (
                            <FadeIn delay={0.2 + (i * 0.1)} key={i}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem', border: '1px solid var(--palha)' }}>
                                    <div
                                        style={{
                                            width: '50px', height: '50px',
                                            borderRadius: '50%',
                                            backgroundColor: 'var(--creme)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}
                                    >
                                        <span style={{ fontSize: '0.6rem', color: 'var(--ocre)' }}>[img]</span>
                                    </div>
                                    <div>
                                        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--preto)' }}>{membro.nome}</div>
                                        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: '#666' }}>{membro.funcao}</div>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                    <FadeIn delay={0.5}>
                        <a href="#contato" style={{
                            fontFamily: 'var(--font-heading)',
                            color: 'var(--ocre)',
                            fontWeight: 600,
                            display: 'inline-block',
                            marginTop: '1rem',
                            borderBottom: '2px solid var(--ocre)',
                            paddingBottom: '2px'
                        }}>
                            Vamos criar uma história para casa →
                        </a>
                    </FadeIn>
                </div>

                {/* Imagem Direita (no desktop, espelhando o Sobre) */}
                <FadeIn direction="left" style={{ order: 1 }}>
                    <div
                        style={{
                            width: '100%',
                            aspectRatio: '4/5',
                            backgroundColor: 'var(--palha)',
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
                                backgroundImage: 'repeating-linear-gradient(-45deg, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 10px)',
                            }}
                        />
                        <span style={{ fontFamily: 'var(--font-heading)', color: 'var(--preto)', opacity: 0.6, fontSize: '0.9rem', letterSpacing: '0.1em' }}>
                            [ imagem ]
                        </span>
                    </div>
                </FadeIn>
            </div>

            <style>{`
        @media (min-width: 768px) {
          .quem-grid {
            grid-template-columns: 1fr 1fr;
          }
          .quem-grid > div:first-child {
            order: 1 !important;
          }
          .quem-grid > div:last-child {
            order: 2 !important;
          }
        }
      `}</style>
        </section >
    );
};

export default QuemSomosSection;
