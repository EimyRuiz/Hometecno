// Pie de página: logo, enlaces y redes.
// `v` trae todos los datos y funciones que calcula App (renderVals).
export default function PiePagina({ v }) {
  return (
    <>
      <footer style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          className="ht-glass"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '18px',
            padding: '14px 14px 14px 26px',
            borderRadius: '999px',
            background: 'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
            border: '1px solid rgba(255,255,255,.2)',
          }}
        >
          <a href="#top" onClick={v.goHome} aria-label="Ir al inicio" style={{ display: 'block', cursor: 'pointer' }}>
            <img
              src="/assets/img/logo-hometecno.png"
              alt="HomeTecno, solución tecnológica para hogares"
              style={{ height: '44px', width: 'auto', display: 'block' }}
            />
          </a>
          <nav aria-label="Pie de página" style={{ display: 'flex', flexWrap: 'wrap', gap: '22px', fontSize: '14px' }}>
            <a href="#top" onClick={v.goServices} style={{ color: '#c9d4e2' }}>
              Servicios
            </a>
            <a href="#top" onClick={v.goMicro} style={{ color: '#c9d4e2' }}>
              Microelectrónica
            </a>
            <a href="#cotizar" onClick={v.goQuote} style={{ color: '#c9d4e2' }}>
              Cotizar
            </a>
            <a href="#agendar" onClick={v.bkOpen} style={{ color: '#c9d4e2' }}>
              Agendar
            </a>
          </nav>
          <div style={{ display: 'flex', gap: '8px' }}>
            <a
              href="#"
              aria-label="Instagram"
              style={{
                width: '46px',
                height: '46px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'rgba(8,13,24,0.55)',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F4F6FA"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
            <a
              href={v.waGeneral}
              target="_blank"
              rel="noopener"
              aria-label="WhatsApp"
              style={{
                width: '46px',
                height: '46px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'rgba(8,13,24,0.55)',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F4F6FA"
                strokeWidth="2"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20l1.3-4A8 8 0 1 1 8 19z" />
                <path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="TikTok"
              style={{
                width: '46px',
                height: '46px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'rgba(8,13,24,0.55)',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F4F6FA"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M14 3v11a4 4 0 1 1-4-4" />
                <path d="M14 3c1 3 3 4.5 6 4.5" />
              </svg>
            </a>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '8px',
            padding: '0 14px 4px',
            fontSize: '13px',
            color: '#9fb0c3',
          }}
        >
          <span>© 2026 HomeTecno. Todos los derechos reservados.</span>
          <span>Sabaneta, Antioquia · Colombia</span>
        </div>
      </footer>
    </>
  );
}
