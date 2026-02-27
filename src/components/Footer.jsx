import React from 'react';

import logo from '../assets/logo-final.svg';

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--preto)',
        borderTop: '1px solid color-mix(in srgb, var(--ocre) 15%, transparent)',
        padding: '4rem clamp(1.5rem, 8vw, 8rem) 2rem',
        color: 'var(--palha)',
        fontFamily: 'var(--font-body)',
        fontSize: '0.9rem'
      }}
    >
      <div
        className="footer-grid"
        style={{
          display: 'grid',
          gap: '3rem',
          maxWidth: '1200px',
          margin: '0 auto',
          marginBottom: '4rem'
        }}
      >
        {/* Coluna 1: Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--creme)', margin: '0 0 0.5rem 0', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>Navegação</h4>
          {['Sobre', 'Trabalhos', 'Galeria', 'Quem somos'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} style={{ transition: 'color 0.2s ease', width: 'fit-content' }} onMouseEnter={(e) => e.target.style.color = 'var(--ocre)'} onMouseLeave={(e) => e.target.style.color = 'var(--palha)'}>
              {link}
            </a>
          ))}
        </div>

        {/* Coluna 2 e 3: Info */}
        <div className="footer-info" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '-0.5rem' }}>
            <img
              src={logo}
              alt="Católé"
              style={{ height: '36px', width: 'auto' }}
              onError={(e) => {
                // Fallback
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <h3 style={{ display: 'none', fontFamily: 'var(--font-display)', color: 'var(--creme)', fontSize: '1.5rem', fontWeight: 900, margin: 0 }}>CaTóLé</h3>
          </div>
          <p style={{ margin: 0, lineHeight: 1.6, maxWidth: '300px' }}>
            Produtora Audiovisual Independente focada na cultura regional do Nordeste brasileiro.
          </p>
          <p style={{ margin: 0, color: '#888' }}>
            Araripina, Pernambuco, Brasil.<br />
            contato@catole.com.br
          </p>
        </div>

        {/* Coluna 4: Espaço vazio / Contatos Sociais ou outro no futuro */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="footer-bottom"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '2rem',
          borderTop: '1px solid color-mix(in srgb, var(--ocre) 10%, transparent)',
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        <p style={{ margin: 0, fontSize: '0.8rem', color: '#666' }}>
          &copy; {new Date().getFullYear()} Católé Produtora. Todos os direitos reservados.
        </p>
        <a href="#" style={{ fontSize: '0.8rem', color: '#666' }}>Política de Privacidade</a>
      </div>

      <style>{`
        .newsletter-btn:hover {
          opacity: 0.9 !important;
        }
        
        .footer-info {
          grid-column: span 1;
        }

        .footer-grid {
          grid-template-columns: 1fr;
          text-align: center;
        }
        
        .footer-bottom {
          flex-direction: column;
          gap: 1rem;
          text-align: center;
        }
        
        .footer-grid > div {
          align-items: center;
        }
        
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            text-align: left;
          }
           .footer-grid > div {
            align-items: flex-start;
          }
          
          .footer-bottom {
            flex-direction: row;
            text-align: left;
          }
        }

        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 2fr 1.5fr;
          }
          .footer-info {
            grid-column: span 1;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
