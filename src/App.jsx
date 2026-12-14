import { Fragment } from 'react';
import HomeTecnoLogica from './logica.js';
import Encabezado from './components/Encabezado.jsx';
import Inicio from './pages/Inicio.jsx';
import Servicios from './pages/Servicios.jsx';
import Micro from './pages/Micro.jsx';
import Cotizar from './pages/Cotizar.jsx';
import ModalAgendar from './components/ModalAgendar.jsx';
import PiePagina from './components/PiePagina.jsx';
import ModalPrivacidad from './components/ModalPrivacidad.jsx';

export default class App extends HomeTecnoLogica {
  static defaultProps = { accent: '#FF7A1A' };

  render() {
    const v = this.renderVals();
    return (
      <>
        <div
          className="ht-page"
          style={{
            position: 'relative',
            minHeight: '100vh',
            boxSizing: 'border-box',
            fontFamily: 'Saira,system-ui,sans-serif',
            color: '#F4F6FA',
            background:
              'radial-gradient(circle at 6% 10%,rgba(255,122,26,.2),transparent 22%),radial-gradient(circle at 95% 40%,rgba(255,122,26,.14),transparent 22%),radial-gradient(circle at 10% 85%,rgba(255,122,26,.12),transparent 20%),#0B1220',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: '-40px',
              zIndex: '0',
              pointerEvents: 'none',
              filter: 'blur(7px)',
              opacity: '.95',
              background:
                'radial-gradient(circle at 12% 18%,rgba(255,122,26,.35),transparent 18%),radial-gradient(circle at 88% 30%,rgba(255,122,26,.25),transparent 16%),radial-gradient(circle at 20% 80%,rgba(255,122,26,.2),transparent 16%),radial-gradient(ellipse at 65% 55%,rgba(31,95,168,0.63),transparent 55%),#0B1220',
              overflow: 'hidden',
            }}
          ></div>
          <div
            aria-hidden="true"
            className="ht-bgfx"
            style={{
              position: 'fixed',
              inset: '0',
              zIndex: '0',
              pointerEvents: 'none',
              backgroundImage:
                'linear-gradient(rgba(31,95,168,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(31,95,168,.07) 1px,transparent 1px)',
              backgroundSize: '72px 72px',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%,transparent 30%,#000 100%)',
              maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%,transparent 30%,#000 100%)',
            }}
          >
            <svg
              viewBox="0 0 1000 700"
              preserveAspectRatio="none"
              width="100%"
              height="100%"
              style={{ position: 'absolute', inset: '0' }}
              fill="none"
            >
              <path
                d="M0 120H180L230 170H420 M0 520H140L200 460H360L400 500 M1000 90H840L790 140H640 M1000 600H860L810 650H700 M120 0V60L160 100 M880 700V640L840 600"
                stroke="rgba(31,95,168,.28)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <g fill="rgba(31,95,168,.45)">
                <circle cx="420" cy="170" r="2.5" />
                <circle cx="400" cy="500" r="2.5" />
                <circle cx="640" cy="140" r="2.5" />
                <circle cx="700" cy="650" r="2.5" />
                <circle cx="160" cy="100" r="2.5" />
                <circle cx="840" cy="600" r="2.5" />
              </g>
            </svg>
          </div>
          <div
            data-ht-root="1"
            className="ht-frame"
            style={{
              position: 'relative',
              zIndex: '1',
              padding: '16px',
              borderRadius: '34px',
              background: 'rgba(11,18,32,0.3)',
              // Sin backdrop-filter: el marco envuelve toda la página (incluido el 3D) y el desenfoque de
              // pantalla completa se recalculaba en cada cuadro del canvas y del scroll.
              border: '1px solid rgba(150,170,200,.14)',
              boxShadow: '0 30px 80px rgba(0,0,0,.5)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                zIndex: '-1',
                borderRadius: '34px',
                pointerEvents: 'none',
                overflow: 'hidden',
                backgroundImage: 'radial-gradient(rgba(120,160,220,.16) 1px,transparent 1.4px)',
                backgroundSize: '26px 26px',
                WebkitMaskImage: 'linear-gradient(180deg,transparent 0,#000 18%,#000 82%,transparent 100%)',
                maskImage: 'linear-gradient(180deg,transparent 0,#000 18%,#000 82%,transparent 100%)',
              }}
            />
            {/* BARRA SUPERIOR */}
            <Encabezado v={v} />
            {v.isHome && <Inicio v={v} />}
            {v.isServices && <Servicios v={v} />}
            {v.isMicro && <Micro v={v} />}
            {v.isQuote && <Cotizar v={v} />}
            {v.devOn && (
              <>
                <div
                  style={{
                    position: 'absolute',
                    left: '0',
                    right: '0',
                    top: '0',
                    bottom: '0',
                    zIndex: '60',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    padding: `${v.mY}px 16px 16px`,
                    boxSizing: 'border-box',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Cerrar"
                    onClick={v.devClose}
                    style={{
                      position: 'absolute',
                      inset: '0',
                      borderRadius: '0',
                      border: '0',
                      background: 'rgba(6,10,20,0.7)',
                      backdropFilter: 'blur(6px)',
                      cursor: 'pointer',
                    }}
                  />
                  <div
                    role="dialog"
                    data-ht-dialog="1"
                    aria-modal="true"
                    aria-label={v.dev.title}
                    className="ht-devm"
                    style={{
                      position: 'relative',
                      width: 'min(760px,100%)',
                      maxHeight: `min(640px,${v.mH}px)`,
                      overflow: 'auto',
                      overscrollBehavior: 'contain',
                      display: 'grid',
                      gridTemplateColumns: 'minmax(0,.9fr) minmax(0,1.1fr)',
                      borderRadius: '30px',
                      background:
                        'linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02) 60%),rgba(17,28,48,0.9)',
                      border: '1px solid rgba(190,210,235,.2)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 30px 80px rgba(0,0,0,.6)',
                    }}
                    className="ht-modal"
                  >
                    <img
                      src={v.dev.img}
                      alt={v.dev.title}
                      className="ht-devm-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        minHeight: '260px',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '28px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          fontSize: '11px',
                          letterSpacing: '3px',
                          color: '#c9d4e2',
                        }}
                      >
                        <span style={{ width: '24px', height: '2px', background: v.accent }} />
                        SERVICIO
                      </div>
                      <h2 style={{ margin: '0', fontSize: '21px', fontWeight: '800' }}>{v.dev.title}</h2>
                      <p style={{ margin: '0', fontSize: '14px', color: '#c9d4e2' }}>{v.dev.desc}</p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <strong style={{ fontSize: '13px', color: '#9fb0c3', letterSpacing: '1px' }}>
                          QUÉ HACEMOS
                        </strong>
                        {(v.dev.items || []).map((it, i_it) => (
                          <Fragment key={i_it}>
                            <span style={{ display: 'flex', gap: '8px', fontSize: '14px' }}>
                              <span aria-hidden="true" style={{ color: v.accent }}>
                                ✓
                              </span>
                              {it.t}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <strong style={{ fontSize: '13px', color: '#9fb0c3', letterSpacing: '1px' }}>
                          FALLAS COMUNES
                        </strong>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {(v.dev.issues || []).map((is, i_is) => (
                            <Fragment key={i_is}>
                              <span
                                style={{
                                  padding: '6px 12px',
                                  borderRadius: '999px',
                                  border: '1px solid rgba(190,210,235,.25)',
                                  fontSize: '12.5px',
                                  color: '#c9d4e2',
                                }}
                              >
                                {is.t}
                              </span>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#9fb0c3' }}>
                        <span>
                          {'Tiempo: '}
                          <strong style={{ color: '#F4F6FA' }}>[TIEMPO]</strong>
                        </span>
                        <span>
                          {'Garantía: '}
                          <strong style={{ color: '#F4F6FA' }}>[DÍAS]</strong>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={v.dev.quote}
                        style={{
                          height: '48px',
                          border: '0',
                          borderRadius: '999px',
                          background: v.accent,
                          color: '#14100c',
                          fontWeight: '600',
                          fontSize: '15px',
                          cursor: 'pointer',
                        }}
                      >
                        Cotizar este equipo →
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={v.devClose}
                      aria-label="Cerrar"
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        border: '1px solid rgba(190,210,235,.3)',
                        background: 'rgba(8,13,24,0.7)',
                        color: '#F4F6FA',
                        fontSize: '18px',
                        cursor: 'pointer',
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </>
            )}
            {/* MODAL AGENDAR CITA */}
            {v.bkOn && <ModalAgendar v={v} />}
            {/* 6. FOOTER */}
            <PiePagina v={v} />
            {/* BOTÓN FLOTANTE WHATSAPP */}
            <div
              style={{
                position: 'sticky',
                bottom: '22px',
                height: '0',
                zIndex: '40',
                display: 'flex',
                justifyContent: 'flex-end',
                pointerEvents: 'none',
                marginRight: '6px',
              }}
            >
              <a
                href={v.waFloat}
                target="_blank"
                rel="noopener"
                aria-label="Escríbenos por WhatsApp"
                className="ht-wa-float"
                style={{
                  pointerEvents: 'auto',
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: '#25D366',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 24px rgba(0,0,0,.45)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '50%',
                    border: '2px solid #25D366',
                    animation: 'htWaPing 2.4s ease-out infinite',
                  }}
                />
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 20l1.3-4A8 8 0 1 1 8 19z" />
                  <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8c-1-.5-1.7-1.2-2.2-2.2l.8-1-1-2z" />
                </svg>
              </a>
            </div>
            {/* MODAL POLÍTICA DE DATOS */}
            {v.privOn && <ModalPrivacidad v={v} />}
          </div>
        </div>
      </>
    );
  }
}
