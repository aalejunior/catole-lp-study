import React from 'react';
import FadeIn from './FadeIn';

// Youtube Video ID constant
const YOUTUBE_VIDEO_ID = "a28u-VwYNK8?si=7f8HcknvXcpXxPOn";

const TrabalhoSection = () => {
    return (
        <section
            id="trabalhos"
            style={{
                backgroundColor: 'var(--preto)',
                padding: '8rem clamp(1.5rem, 8vw, 8rem)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
            }}
        >
            {/* Faixa lateral esquerda com degradê */}
            <div
                style={{
                    position: 'absolute',
                    top: 0, bottom: 0, left: 0,
                    width: '4px',
                    backgroundColor: 'var(--ocre)'
                }}
            />

            <div style={{ maxWidth: '900px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', marginBottom: '4rem' }}>
                <FadeIn>
                    <p
                        style={{
                            fontFamily: 'var(--font-heading)',
                            textTransform: 'uppercase',
                            color: 'var(--ocre)',
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            fontSize: '0.875rem',
                            margin: 0
                        }}
                    >
                        Último Trabalho
                    </p>
                </FadeIn>

                <FadeIn delay={0.1}>
                    <h2
                        style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(2rem, 5vw, 4rem)',
                            color: 'var(--creme)',
                            fontWeight: 600,
                            letterSpacing: '-0.02em',
                            margin: 0,
                            lineHeight: 1.1
                        }}
                    >
                        Entre o pó e o <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400 }}>spray</span>
                    </h2>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <p
                        style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '1.1rem',
                            color: 'var(--palha)',
                            lineHeight: 1.7,
                            margin: 0,
                            maxWidth: '680px'
                        }}
                    >
                        Nosso novo documentário mergulha no universo do GraffGesso, evento que transforma muros e calçadas em telas vivas.Entre o Pó e o Spray revela como a arte urbana dialoga com o sertão, a poeira e a resistência.É um retrato poético de quem pinta sonhos com spray e reescreve sua paisagem com cor.
                    </p>
                </FadeIn>
            </div>

            <FadeIn delay={0.3} style={{ width: '100%', maxWidth: '900px' }}>
                <div
                    style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '16/9',
                        backgroundColor: '#111',
                        boxShadow: '0 30px 60px -20px rgba(226, 109, 40, 0.2)',
                        overflow: 'hidden'
                    }}
                >
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ position: 'absolute', top: 0, left: 0 }}
                    />
                </div>
            </FadeIn>
        </section>
    );
};

export default TrabalhoSection;
