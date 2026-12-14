import { Fragment } from 'react';

// Escala del contenido del encabezado en escritorio (--ht-hd, ver .ht-frame en styles.css). En celular vale 1px.
// La geometría que une la pestaña con el hero (padding inferior 24px, margen -32px, esquinas) NO se escala.
// Logo y menú/botones tienen además su propio factor en escritorio (--ht-logo, --ht-nav en .ht-frame).
const hl = (px) => `calc(${px} * var(--ht-hd, 1px) * var(--ht-logo, 1))`;
const hn = (px) => `calc(${px} * var(--ht-hd, 1px) * var(--ht-nav, 1))`;
// Alto de un enlace del menú = 2 * 11 (padding) + 14 * 1.5 (línea) = 43 unidades. Lo que crece el menú
// (43 * (--ht-nav - 1)) se compensa subiendo el header: así el fondo de la pestaña, y con él la línea del
// hero del lado derecho, se queda exactamente donde estaba.
const NAV_GROW = 'calc(-43 * var(--ht-hd, 1px) * (var(--ht-nav, 1) - 1))';

// Barra superior: logo, menú principal y botón de WhatsApp.
// `v` trae todos los datos y funciones que calcula App (renderVals).
export default function Encabezado({ v }) {
  return (
    <>
      <header
        id="top"
        className="ht-hdr"
        style={{
          // Sticky: sigue ocupando su lugar en el flujo (espacio reservado), así el hero no brinca.
          position: 'sticky',
          top: '12px',
          zIndex: '30',
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) auto minmax(0,1fr)',
          alignItems: 'start',
          gap: '12px',
          marginTop: NAV_GROW,
          // Alto, padding, top y margen fijos: al despegarse solo cambian transform/opacity (styles.css).
          marginBottom: '-32px',
        }}
      >
        <a
          href="#top"
          onClick={v.goHome}
          aria-label="Ir al inicio"
          className="ht-glass ht-logo"
          style={{
            cursor: 'pointer',
            justifySelf: 'center',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: `${hl(4)} ${hl(26)} ${hl(4)} ${hl(22)}`,
            borderRadius: '999px',
            background: 'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
            border: '1px solid rgba(255,255,255,.2)',
          }}
        >
          <img
            src="/assets/img/logo-hometecno.png"
            alt="HomeTecno, solución tecnológica para hogares"
            style={{
              height: hl(44),
              width: hl(166),
              objectFit: 'cover',
              objectPosition: 'left center',
              display: 'block',
            }}
          />
        </a>
        <nav
          aria-label="Principal"
          id="ht-nav"
          className="ht-tab"
          data-open={v.navOpenAttr}
          style={{
            position: 'relative',
            isolation: 'isolate',
            display: 'flex',
            flexWrap: 'wrap',
            gap: hn(4),
            padding: '8px 8px 24px',
            borderRadius: '30px 30px 0 0',
            border: '1px solid transparent',
          }}
        >
          {/* Dos fondos que se cruzan con opacity/transform: pestaña unida al hero y píldora flotante */}
          <span className="ht-tab-bg" aria-hidden="true" />
          <span className="ht-tab-pill" aria-hidden="true" />
          {/* Tramo extra del borde izquierdo de la pestaña: baja hasta la esquina izquierda, que en escritorio
              está --ht-drop más abajo que la derecha (el hero está más abajo del lado del logo). */}
          <span className="ht-tab-leg" aria-hidden="true" />
          <span
            className="ht-tabline"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-1px',
              right: '-1px',
              top: '-1px',
              bottom: '43px',
              border: '1.2px solid rgba(255,255,255,.26)',
              borderBottom: '0',
              borderRadius: '30px 30px 0 0',
              pointerEvents: 'none',
            }}
          />
          <span
            className="ht-corner"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-28px',
              // del lado del logo la unión con el hero está --ht-drop más abajo (solo escritorio)
              bottom: 'calc(12px - var(--ht-drop, 0px))',
              width: '28px',
              height: '30px',
              background:
                'radial-gradient(circle 60px at 0 0,transparent 27.2px,rgba(255,255,255,.26) 27.4px,rgba(255,255,255,.26) 28.6px,#111C30 28.8px)',
            }}
          />
          <span
            className="ht-corner"
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: '-28px',
              bottom: '12px',
              width: '28px',
              height: '30px',
              background:
                'radial-gradient(circle 60px at 100% 0,transparent 27.2px,rgba(255,255,255,.26) 27.4px,rgba(255,255,255,.26) 28.6px,#111C30 28.8px)',
            }}
          />
          {(v.nav || []).map((n, i_n) => (
            <Fragment key={i_n}>
              <a
                href={n.href}
                onClick={n.go}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: hn(8),
                  padding: `${hn(11)} ${hn(18)}`,
                  borderRadius: '999px',
                  fontSize: hn(14),
                  lineHeight: '1.5',
                  background: n.bg,
                  color: n.color,
                }}
              >
                <svg
                  width="17"
                  height="17"
                  style={{ width: hn(17), height: hn(17) }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={n.icon} />
                </svg>
                {n.label}
              </a>
            </Fragment>
          ))}
        </nav>
        <div className="ht-hdr-r" style={{ justifySelf: 'center', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="ht-burger"
            onClick={v.navToggle}
            aria-label={v.navLabel}
            aria-expanded={v.navOpenAttrB}
            aria-controls="ht-nav"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,.18)',
              background: 'rgba(17,28,48,.7)',
              color: '#F4F6FA',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: '0',
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d={v.navIcon} />
            </svg>
          </button>
          <button
            type="button"
            onClick={v.bkOpen}
            style={{
              padding: `${hn(12)} ${hn(24)}`,
              border: '0',
              borderRadius: '999px',
              background: v.accent,
              color: '#14100c',
              fontWeight: '600',
              fontSize: hn(14),
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Agendar
          </button>
          <a
            href={v.waGeneral}
            target="_blank"
            rel="noopener"
            aria-label="Escríbenos por WhatsApp"
            style={{
              width: hn(44),
              height: hn(44),
              borderRadius: '50%',
              background: '#F4F6FA',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="24"
              height="24"
              style={{ width: hn(24), height: hn(24) }}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0B1220"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 20l1.3-4A8 8 0 1 1 8 19z" />
              <path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" />
            </svg>
          </a>
        </div>
      </header>
    </>
  );
}
