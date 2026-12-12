import { Fragment } from 'react';

// Página de inicio: hero 3D, servicios, por qué HomeTecno, FAQ y formulario.
// `v` trae todos los datos y funciones que calcula App (renderVals).
export default function Inicio({ v }) {
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* 2. HERO (órgano con mordida abajo a la derecha) */}
        <section
          id="inicio"
          className="ht-glass"
          style={{
            position: 'relative',
            padding: '44px 44px 64px',
            borderRadius: '32px',
            border: '1px solid rgba(255,255,255,.2)',
            background:
              'linear-gradient(180deg,#111C30 0,#111C30 30px,rgba(11,18,32,0.86) 55%,rgba(11,18,32,0.72) 100%)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: '0 16px 40px rgba(0,0,0,.4)',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '0',
              borderRadius: '32px',
              pointerEvents: 'none',
              opacity: 'calc(0.8 + var(--ht-hero-p, 0) * 0.2)',
              background:
                'radial-gradient(circle at 20% 30%,rgba(255,154,77,.9) 0 1.5px,transparent 2px),radial-gradient(circle at 70% 18%,rgba(201,212,226,.8) 0 1px,transparent 1.5px),radial-gradient(circle at 85% 70%,rgba(255,154,77,.8) 0 1.5px,transparent 2px),radial-gradient(circle at 40% 85%,rgba(201,212,226,.7) 0 1px,transparent 1.5px),radial-gradient(ellipse at 72% 50%,rgba(31,95,168,0.49),transparent 60%)',
              overflow: 'hidden',
            }}
          >
            <svg
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
              width="100%"
              height="100%"
              style={{ position: 'absolute', inset: '0' }}
              fill="none"
            ></svg>
          </div>
          <div
            aria-hidden="true"
            className="ht-herobg"
            style={{
              position: 'absolute',
              inset: '0',
              borderRadius: '32px',
              pointerEvents: 'none',
              overflow: 'hidden',
              zIndex: '0',
              WebkitMaskImage: 'radial-gradient(ellipse 60% 75% at 72% 50%,#000 0,rgba(0,0,0,.55) 45%,transparent 80%)',
              maskImage: 'radial-gradient(ellipse 60% 75% at 72% 50%,#000 0,rgba(0,0,0,.55) 45%,transparent 80%)',
            }}
          >
            <svg width="100%" height="100%" style={{ position: 'absolute', inset: '0' }}>
              <defs>
                <pattern id="htHex" width="38.1" height="66" patternUnits="userSpaceOnUse">
                  <path
                    d="M38.1 33.0 L19.1 44.0 L0.0 33.0 L-0.0 11.0 L19.1 0.0 L38.1 11.0Z"
                    fill="none"
                    stroke="rgba(90,160,240,.13)"
                    strokeWidth="1"
                  />
                  <path
                    d="M38.1 33.0 L19.1 44.0 L0.0 33.0 L-0.0 11.0 L19.1 0.0 L38.1 11.0Z"
                    transform="translate(19.1 33.0)"
                    fill="none"
                    stroke="rgba(90,160,240,.13)"
                    strokeWidth="1"
                  />
                  <path
                    d="M38.1 33.0 L19.1 44.0 L0.0 33.0 L-0.0 11.0 L19.1 0.0 L38.1 11.0Z"
                    transform="translate(-19.1 33.0)"
                    fill="none"
                    stroke="rgba(90,160,240,.13)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#htHex)" />
            </svg>
            <span
              style={{
                position: 'absolute',
                left: '62%',
                top: '50%',
                width: '520px',
                height: '520px',
                margin: '-260px 0 0 -260px',
                borderRadius: '50%',
                background: 'radial-gradient(circle,rgba(31,95,168,.22),transparent 65%)',
              }}
            />
            <span
              className="ht-orbit"
              style={{
                position: 'absolute',
                left: '62%',
                top: '50%',
                width: '440px',
                height: '440px',
                margin: '-220px 0 0 -220px',
                borderRadius: '50%',
                border: '1px dashed rgba(90,160,240,.16)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '62%',
                top: '50%',
                width: '600px',
                height: '600px',
                margin: '-300px 0 0 -300px',
                borderRadius: '50%',
                border: '1px solid rgba(90,160,240,.08)',
              }}
            />
          </div>
          <div
            className="ht-mono ht-fx"
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '18px',
              right: '28px',
              display: 'flex',
              gap: '16px',
              fontSize: '10px',
              letterSpacing: '2px',
              color: '#1F5FA8',
              opacity: '.8',
              zIndex: '2',
            }}
          >
            <span>
              <span
                style={{
                  display: 'inline-block',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#3ddc84',
                  marginRight: '6px',
                  animation: 'htBlink 1.4s infinite',
                }}
              />
              SISTEMA EN LÍNEA
            </span>
            <span>// LAB-01</span>
          </div>
          <div
            className="ht-mono"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '44px',
              bottom: '22px',
              fontSize: '10px',
              letterSpacing: '2px',
              color: 'rgba(31,95,168,0.84)',
              zIndex: '2',
            }}
          >
            DIAGNÓSTICO · MICROSOLDADURA · CALIBRACIÓN
          </div>
          <div className="ht-hero-in" style={{ position: 'relative' }}>
            <div
              className="ht-hero-txt"
              style={{
                position: 'relative',
                zIndex: '3',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                opacity: v.heroTextOp,
                filter: `blur(${v.heroTextBlur})`,
                transform: `translateY(${v.heroTextY})`,
                transition: 'opacity .15s linear',
              }}
            >
              <h1
                style={{
                  margin: '0',
                  fontSize: '48px',
                  lineHeight: '1.05',
                  fontWeight: '800',
                  color: '#F4F6FA',
                  letterSpacing: '-.5px',
                }}
              >
                Reparación
                <br />
                {'de '}
                <span style={{ color: v.accent }}>Tecnología</span>
              </h1>
              <p style={{ margin: '-4px 0 10px', fontSize: '20px', color: '#F4F6FA' }}>Hometecno Colombia</p>
              <div
                className="ht-chips"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                  gap: '12px',
                  maxWidth: '500px',
                }}
              >
                {(v.heroChips || []).map((c, i_c) => (
                  <Fragment key={i_c}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        minHeight: '48px',
                        boxSizing: 'border-box',
                        padding: '10px 16px',
                        borderRadius: '14px',
                        background:
                          'linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02)),rgba(8,13,24,0.5)',
                        border: '1px solid rgba(190,210,235,.22)',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.08)',
                      }}
                    >
                      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                        <span style={{ fontSize: '14px', color: '#F4F6FA' }}>{c.label}</span>
                        {c.sub && (
                          <>
                            <span style={{ fontSize: '10px', color: '#a9b6c8' }}>{c.sub}</span>
                          </>
                        )}
                      </span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#a9b6c8"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{ flex: 'none' }}
                      >
                        <path d={c.icon} />
                      </svg>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div
              className="ht-phone"
              style={{
                position: 'relative',
                zIndex: '1',
                height: '520px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: v.phoneShift,
                transition: 'transform .15s linear',
              }}
            >
              <span
                aria-hidden="true"
                className="ht-3d-glow"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '540px',
                  height: '540px',
                  margin: '-270px 0 0 -270px',
                  borderRadius: '50%',
                  zIndex: '1',
                  pointerEvents: 'none',
                  background:
                    'radial-gradient(circle,rgba(235,242,255,.55) 0,rgba(150,195,255,.45) 25%,rgba(60,130,220,.4) 45%,rgba(31,95,168,.25) 62%,rgba(31,95,168,0) 74%)',
                  filter: 'blur(28px)',
                  opacity: v.phoneOp,
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '320px',
                  height: '320px',
                  margin: '-160px 0 0 -160px',
                  borderRadius: '50%',
                  zIndex: '1',
                  pointerEvents: 'none',
                  background: 'radial-gradient(circle,rgba(255,255,255,.6),rgba(200,225,255,0) 70%)',
                  filter: 'blur(18px)',
                  opacity: v.phoneOp,
                }}
              />
              <canvas
                className="ht-3d"
                data-ht-3d="1"
                data-src="/assets/3d/phone.glb"
                data-spread={v.phoneSpread}
                aria-label="Modelo 3D de un celular. Arrastra para girarlo."
                role="img"
                style={{
                  position: 'absolute',
                  inset: '-20px -10px',
                  width: 'calc(100% + 20px)',
                  height: 'calc(100% + 40px)',
                  display: 'block',
                  cursor: 'grab',
                  touchAction: 'pan-y',
                  zIndex: '2',
                  filter: `blur(${v.phoneBlur})`,
                  opacity: v.phoneOp,
                  transition: 'filter .15s linear,opacity .15s linear',
                }}
              />
              <img
                className="ht-3d-fb"
                src="/assets/img/hero-celular-despiece.jpg"
                alt="Celular desarmado en capas mientras brazos robóticos reparan la placa"
                style={{
                  width: '108%',
                  maxWidth: 'none',
                  height: 'auto',
                  display: 'block',
                  WebkitMaskImage: 'radial-gradient(ellipse 56% 56% at 50% 50%,#000 60%,transparent 100%)',
                  maskImage: 'radial-gradient(ellipse 56% 56% at 50% 50%,#000 60%,transparent 100%)',
                  animation: 'htBob 6s ease-in-out infinite',
                  filter: `blur(${v.phoneBlur})`,
                  opacity: v.phoneOp,
                  transition: 'filter .15s linear,opacity .15s linear',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: '6px',
                  transform: 'translateX(-50%)',
                  zIndex: '3',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  opacity: v.phoneOp,
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: '11px',
                    letterSpacing: '.12em',
                    color: '#9fb0c8',
                    whiteSpace: 'nowrap',
                  }}
                >
                  // ARRASTRA PARA GIRAR
                </span>
                <button
                  type="button"
                  onClick={v.phoneToggle}
                  aria-pressed={v.phoneOpenAria}
                  className="ht-glass"
                  style={{
                    padding: '8px 16px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,.2)',
                    background: 'rgba(17,28,48,.7)',
                    color: '#F4F6FA',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {v.phoneBtn}
                </button>
              </div>
            </div>
          </div>
        </section>
        {/* 01 SERVICIOS */}
        <div className="ht-sec">
          <div className="ht-sec-h">
            <span className="ht-sec-n">01</span>
            <span className="ht-sec-l">SERVICIOS</span>
            <span className="ht-sec-line" />
          </div>
          <div className="ht-sec-t">
            <h2>
              {'Reparamos todo tipo de '}
              <span style={{ color: v.accent }}>dispositivos</span>
            </h2>
            <p>Toca una foto para ver qué hacemos con cada equipo.</p>
          </div>
          <section id="servicios" className="ht-2" style={{ alignItems: 'center' }}>
            <div
              className="ht-glass"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                padding: '36px',
                borderRadius: '32px',
                background:
                  'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                border: '1px solid rgba(255,255,255,.2)',
              }}
            >
              <a
                href="#top"
                onClick={v.goServices}
                aria-label="Ver todos los servicios"
                style={{
                  position: 'absolute',
                  top: '-16px',
                  right: '-16px',
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: v.accent,
                  border: '16px solid rgba(11,18,32,0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#14100c',
                  fontSize: '26px',
                  fontWeight: '700',
                }}
              >
                ↗
              </a>
              <h3 style={{ margin: '0', paddingRight: '56px', fontSize: '22px', lineHeight: '1.2', fontWeight: '700' }}>
                Celulares, computadores, impresoras, cámaras y placas
              </h3>
              <p style={{ margin: '0', color: '#9fb0c3', fontSize: '15px' }}>
                Desde computadores, impresoras y celulares hasta cámaras de seguridad y microelectrónica avanzada.
              </p>
              <a
                href="#top"
                onClick={v.goServices}
                style={{
                  alignSelf: 'flex-start',
                  padding: '11px 22px',
                  borderRadius: '999px',
                  border: '1px solid rgba(150,170,200,.35)',
                  color: '#F4F6FA',
                  fontSize: '14px',
                }}
              >
                Ver todos los servicios →
              </a>
            </div>
            <div
              id="micro"
              className="ht-gal"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '10px' }}
            >
              <button
                type="button"
                className="ht-glass ht-card"
                onClick={v.dev0}
                aria-label="Ver más sobre: Instalación de cámara"
                style={{
                  position: 'relative',
                  padding: '0',
                  border: '0',
                  background: 'transparent',
                  cursor: 'pointer',
                  borderRadius: '22px',
                }}
              >
                <img
                  src="/assets/img/servicio-camaras.jpg"
                  alt="Instalación de cámara"
                  style={{
                    aspectRatio: '3/4',
                    borderRadius: '22px',
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,.2)',
                    boxSizing: 'border-box',
                    padding: '6px',
                    width: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <span
                  className="ht-more"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '6px',
                    right: '6px',
                    bottom: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '8px',
                    padding: '40px 14px 14px',
                    borderRadius: '0 0 17px 17px',
                    background: 'linear-gradient(180deg,rgba(8,13,24,0),rgba(8,13,24,.9) 60%)',
                    textAlign: 'left',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    className="ht-more-t"
                    style={{ fontSize: '15px', fontWeight: '700', color: '#F4F6FA', lineHeight: '1.2' }}
                  >
                    Instalación de cámara
                  </span>
                  <span
                    className="ht-more-b"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 13px',
                      borderRadius: '999px',
                      background: '#FF7A1A',
                      color: '#14100c',
                      fontSize: '12.5px',
                      fontWeight: '700',
                    }}
                  >
                    Ver más
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </button>
              <button
                type="button"
                className="ht-glass ht-card"
                onClick={v.dev1}
                aria-label="Ver más sobre: Portátil"
                style={{
                  position: 'relative',
                  padding: '0',
                  border: '0',
                  background: 'transparent',
                  cursor: 'pointer',
                  borderRadius: '22px',
                  marginTop: '24px',
                }}
              >
                <img
                  src="/assets/img/servicio-portatil.jpg"
                  alt="Portátil"
                  style={{
                    aspectRatio: '3/4',
                    borderRadius: '22px',
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,.2)',
                    boxSizing: 'border-box',
                    padding: '6px',
                    width: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <span
                  className="ht-more"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '6px',
                    right: '6px',
                    bottom: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '8px',
                    padding: '40px 14px 14px',
                    borderRadius: '0 0 17px 17px',
                    background: 'linear-gradient(180deg,rgba(8,13,24,0),rgba(8,13,24,.9) 60%)',
                    textAlign: 'left',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    className="ht-more-t"
                    style={{ fontSize: '15px', fontWeight: '700', color: '#F4F6FA', lineHeight: '1.2' }}
                  >
                    Portátil
                  </span>
                  <span
                    className="ht-more-b"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 13px',
                      borderRadius: '999px',
                      background: '#FF7A1A',
                      color: '#14100c',
                      fontSize: '12.5px',
                      fontWeight: '700',
                    }}
                  >
                    Ver más
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </button>
              <button
                type="button"
                className="ht-glass ht-card"
                onClick={v.dev2}
                aria-label="Ver más sobre: Impresora"
                style={{
                  position: 'relative',
                  padding: '0',
                  border: '0',
                  background: 'transparent',
                  cursor: 'pointer',
                  borderRadius: '22px',
                }}
              >
                <img
                  src="/assets/img/servicio-impresora.jpg"
                  alt="Impresora"
                  style={{
                    aspectRatio: '3/4',
                    borderRadius: '22px',
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,.2)',
                    boxSizing: 'border-box',
                    padding: '6px',
                    width: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <span
                  className="ht-more"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '6px',
                    right: '6px',
                    bottom: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '8px',
                    padding: '40px 14px 14px',
                    borderRadius: '0 0 17px 17px',
                    background: 'linear-gradient(180deg,rgba(8,13,24,0),rgba(8,13,24,.9) 60%)',
                    textAlign: 'left',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    className="ht-more-t"
                    style={{ fontSize: '15px', fontWeight: '700', color: '#F4F6FA', lineHeight: '1.2' }}
                  >
                    Impresora
                  </span>
                  <span
                    className="ht-more-b"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 13px',
                      borderRadius: '999px',
                      background: '#FF7A1A',
                      color: '#14100c',
                      fontSize: '12.5px',
                      fontWeight: '700',
                    }}
                  >
                    Ver más
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </button>
              <button
                type="button"
                className="ht-glass ht-card"
                onClick={v.dev3}
                aria-label="Ver más sobre: Placa de circuito"
                style={{
                  position: 'relative',
                  padding: '0',
                  border: '0',
                  background: 'transparent',
                  cursor: 'pointer',
                  borderRadius: '22px',
                  marginTop: '24px',
                }}
              >
                <img
                  src="/assets/img/micro-placa-soldadura.jpg"
                  alt="Placa de circuito"
                  style={{
                    aspectRatio: '3/4',
                    borderRadius: '22px',
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,.2)',
                    boxSizing: 'border-box',
                    padding: '6px',
                    width: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <span
                  className="ht-more"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '6px',
                    right: '6px',
                    bottom: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '8px',
                    padding: '40px 14px 14px',
                    borderRadius: '0 0 17px 17px',
                    background: 'linear-gradient(180deg,rgba(8,13,24,0),rgba(8,13,24,.9) 60%)',
                    textAlign: 'left',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    className="ht-more-t"
                    style={{ fontSize: '15px', fontWeight: '700', color: '#F4F6FA', lineHeight: '1.2' }}
                  >
                    Placa de circuito
                  </span>
                  <span
                    className="ht-more-b"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 13px',
                      borderRadius: '999px',
                      background: '#FF7A1A',
                      color: '#14100c',
                      fontSize: '12.5px',
                      fontWeight: '700',
                    }}
                  >
                    Ver más
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </button>
            </div>
          </section>
        </div>
        {/* 02 POR QUÉ HOMETECNO */}
        <div className="ht-sec">
          <div className="ht-sec-h">
            <span className="ht-sec-n">02</span>
            <span className="ht-sec-l">POR QUÉ HOMETECNO</span>
            <span className="ht-sec-line" />
          </div>
          <div className="ht-sec-t">
            <h2>
              {'Recogemos y entregamos '}
              <span style={{ color: v.accent }}>a domicilio</span>
            </h2>
            <p>
              Cotizas en línea, pasamos por tu equipo y te lo devolvemos reparado. Para empresas, el técnico va hasta tu
              oficina.
            </p>
          </div>
          <section className="ht-2" style={{ alignItems: 'stretch' }}>
            <section
              style={{
                position: 'relative',
                minHeight: '380px',
                borderRadius: '32px',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,.2)',
                background: 'rgba(17,28,48,0.6)',
              }}
            >
              <img
                src="/assets/img/celular-pantalla-rota.jpg"
                alt="mano con celular de pantalla rota"
                style={{
                  position: 'absolute',
                  inset: '0',
                  background: 'rgba(17,28,48,0.6)',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '0',
                  bottom: '0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '20px 26px',
                  borderRadius: '0 34px 0 0',
                  background: 'rgba(8,13,24,0.55)',
                }}
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span style={{ fontSize: '15px', lineHeight: '1.3' }}>
                  <strong>Calidad y garantía</strong>
                  <br />
                  en cada reparación
                </span>
              </div>
            </section>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
              {(v.perks || []).map((p, i_p) => (
                <Fragment key={i_p}>
                  <div
                    className="ht-glass"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '18px',
                      padding: '22px 24px',
                      borderRadius: '24px',
                      background:
                        'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                      border: '1px solid rgba(255,255,255,.2)',
                    }}
                  >
                    <span
                      style={{
                        flex: 'none',
                        width: '52px',
                        height: '52px',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(255,122,26,.12)',
                        border: '1px solid rgba(255,122,26,.35)',
                      }}
                    >
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={v.accent}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={p.icon} />
                      </svg>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <strong style={{ fontSize: '16px' }}>{p.label}</strong>
                      <span style={{ fontSize: '14px', color: '#9fb0c3' }}>{p.d}</span>
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
          </section>
        </div>
        {/* 03 PREGUNTAS FRECUENTES */}
        <div className="ht-sec">
          <div className="ht-sec-h">
            <span className="ht-sec-n">03</span>
            <span className="ht-sec-l">PREGUNTAS FRECUENTES</span>
            <span className="ht-sec-line" />
          </div>
          <div className="ht-sec-t">
            <h2>
              {'Resolvemos tus '}
              <span style={{ color: v.accent }}>dudas</span>
            </h2>
            <p>Lo que más nos preguntan antes de agendar.</p>
          </div>
          <section id="faq" className="ht-2" style={{ alignItems: 'stretch' }}>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {(v.faqs || []).map((f, i_f) => (
                <Fragment key={i_f}>
                  <div
                    style={{
                      position: 'relative',
                      marginTop: f.mt,
                      borderRadius: '24px',
                      background: f.bg,
                      color: f.fg,
                      boxShadow: '0 -8px 20px rgba(0,0,0,.3)',
                      border: '1px solid rgba(255,255,255,.2)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: '10px',
                        top: '18px',
                        width: '10px',
                        height: '26px',
                        borderRadius: '6px',
                        background: f.nub,
                      }}
                    />
                    <button
                      type="button"
                      onClick={f.toggle}
                      aria-expanded={f.open}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        padding: '18px 18px 18px 32px',
                        background: 'transparent',
                        border: '0',
                        color: 'inherit',
                        fontSize: '15px',
                        fontWeight: '500',
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      {f.q}
                      <span aria-hidden="true" style={{ flex: 'none', fontSize: '20px' }}>
                        {f.sign}
                      </span>
                    </button>
                    {f.open && (
                      <>
                        <p
                          style={{
                            margin: '0',
                            padding: '0 18px 22px 32px',
                            fontSize: '14px',
                            lineHeight: '1.5',
                            color: '#3a4a5e',
                          }}
                        >
                          {f.a}
                        </p>
                      </>
                    )}
                  </div>
                </Fragment>
              ))}
            </div>
            <div
              className="ht-glass"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                alignItems: 'flex-end',
                textAlign: 'right',
                justifyContent: 'center',
                padding: '36px',
                borderRadius: '32px',
                background:
                  'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                border: '1px solid rgba(255,255,255,.2)',
              }}
            >
              <h3 style={{ margin: '0', fontSize: '22px', fontWeight: '700' }}>¿No encuentras tu pregunta?</h3>
              <p style={{ margin: '0', color: '#9fb0c3', fontSize: '15px', maxWidth: '300px' }}>
                Escríbenos y un técnico te responde.
              </p>
              <a
                href={v.waFaq}
                target="_blank"
                rel="noopener"
                style={{
                  padding: '12px 22px',
                  borderRadius: '999px',
                  border: '1px solid rgba(150,170,200,.35)',
                  color: '#F4F6FA',
                  fontSize: '14px',
                }}
              >
                Escribir por WhatsApp →
              </a>
            </div>
          </section>
        </div>
        {/* 04 COTIZA */}
        <div className="ht-sec">
          <div className="ht-sec-h">
            <span className="ht-sec-n">04</span>
            <span className="ht-sec-l">COTIZA TU SERVICIO</span>
            <span className="ht-sec-line" />
          </div>
          <div className="ht-sec-t">
            <h2>
              {'Cuéntanos qué '}
              <span style={{ color: v.accent }}>necesitas</span>
            </h2>
            <p>Te asesoramos sin compromiso.</p>
          </div>
          <section className="ht-2" style={{ alignItems: 'stretch' }}>
            <div
              className="ht-glass"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                justifyContent: 'center',
                padding: '36px',
                borderRadius: '32px',
                background:
                  'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                border: '1px solid rgba(255,255,255,.2)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span
                    style={{
                      flex: 'none',
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'Saira,sans-serif',
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#FF7A1A',
                      border: '1px solid rgba(255,122,26,.45)',
                    }}
                  >
                    1
                  </span>
                  <span style={{ fontSize: '15px', color: '#c9d4e2' }}>Nos cuentas qué le pasa a tu equipo</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span
                    style={{
                      flex: 'none',
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'Saira,sans-serif',
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#FF7A1A',
                      border: '1px solid rgba(255,122,26,.45)',
                    }}
                  >
                    2
                  </span>
                  <span style={{ fontSize: '15px', color: '#c9d4e2' }}>
                    Te respondemos por WhatsApp con un precio aproximado
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span
                    style={{
                      flex: 'none',
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'Saira,sans-serif',
                      fontSize: '13px',
                      fontWeight: '700',
                      color: '#FF7A1A',
                      border: '1px solid rgba(255,122,26,.45)',
                    }}
                  >
                    3
                  </span>
                  <span style={{ fontSize: '15px', color: '#c9d4e2' }}>Agendamos la visita a tu casa u oficina</span>
                </div>
              </div>
              <span style={{ height: '1px', background: 'rgba(255,255,255,.1)' }} />
              <p style={{ margin: '0', fontSize: '14px', color: '#9fb0c3' }}>¿Ya sabes qué necesitas?</p>
              <button
                type="button"
                onClick={v.bkOpen}
                style={{
                  alignSelf: 'flex-start',
                  padding: '13px 24px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,122,26,.6)',
                  background: 'rgba(255,122,26,.12)',
                  color: '#F4F6FA',
                  fontSize: '15px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                Agendar una visita →
              </button>
            </div>
            <form
              id="cotizar"
              className="ht-glass"
              style={{
                position: 'relative',
                boxSizing: 'border-box',
                padding: '32px',
                borderRadius: '32px',
                background:
                  'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                border: '1px solid rgba(255,255,255,.2)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <h3 style={{ margin: '0 0 4px', fontSize: '18px', fontWeight: '700' }}>Déjanos tus datos</h3>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0 18px',
                  borderRadius: '999px',
                  border: '1px solid rgba(150,170,200,.25)',
                  background: 'rgba(8,13,24,0.55)',
                }}
              >
                <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
                  Nombre completo
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9fb0c3"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
                </svg>
                <input
                  placeholder="Nombre completo"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '48px',
                    background: 'transparent',
                    border: '0',
                    outline: 'none',
                    color: '#F4F6FA',
                    fontSize: '15px',
                  }}
                />
              </label>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0 18px',
                  borderRadius: '999px',
                  border: '1px solid rgba(150,170,200,.25)',
                  background: 'rgba(8,13,24,0.55)',
                }}
              >
                <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
                  Teléfono o WhatsApp
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9fb0c3"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
                <input
                  placeholder="Teléfono / WhatsApp"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '48px',
                    background: 'transparent',
                    border: '0',
                    outline: 'none',
                    color: '#F4F6FA',
                    fontSize: '15px',
                  }}
                />
              </label>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0 18px',
                  borderRadius: '999px',
                  border: '1px solid rgba(150,170,200,.25)',
                  background: 'rgba(8,13,24,0.55)',
                }}
              >
                <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
                  Tipo de dispositivo
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9fb0c3"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8" />
                </svg>
                <select
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '48px',
                    background: 'transparent',
                    border: '0',
                    outline: 'none',
                    color: '#c9d4e2',
                    fontSize: '15px',
                  }}
                >
                  <option>Tipo de dispositivo</option>
                  <option>Celular</option>
                  <option>Computador</option>
                  <option>Impresora</option>
                  <option>Cámara</option>
                  <option>Otro</option>
                </select>
              </label>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0 18px',
                  borderRadius: '999px',
                  border: '1px solid rgba(150,170,200,.25)',
                  background: 'rgba(8,13,24,0.55)',
                }}
              >
                <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
                  Qué necesitas
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9fb0c3"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M14 7a4 4 0 0 0 5 5l-8 8a2 2 0 0 1-3-3l8-8a4 4 0 0 0-2-2z" />
                </svg>
                <select
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '48px',
                    background: 'transparent',
                    border: '0',
                    outline: 'none',
                    color: '#c9d4e2',
                    fontSize: '15px',
                  }}
                >
                  <option>¿Qué necesitas?</option>
                  <option>Reparación</option>
                  <option>Instalación de cámaras</option>
                  <option>Microelectrónica</option>
                  <option>Cotización</option>
                </select>
              </label>
              <label
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '14px 18px',
                  borderRadius: '24px',
                  border: '1px solid rgba(150,170,200,.25)',
                  background: 'rgba(8,13,24,0.55)',
                }}
              >
                <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>Mensaje</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9fb0c3"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
                <textarea
                  rows="3"
                  placeholder="Mensaje (opcional)"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    background: 'transparent',
                    border: '0',
                    outline: 'none',
                    color: '#F4F6FA',
                    fontSize: '15px',
                    resize: 'vertical',
                  }}
                />
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    fontSize: '13px',
                    letterSpacing: '0',
                    color: '#a9b6c8',
                    cursor: 'pointer',
                    lineHeight: '1.45',
                    textAlign: 'left',
                  }}
                >
                  <input
                    type="checkbox"
                    onClick={v.cHomeToggle}
                    aria-describedby="cHome-err"
                    style={{
                      margin: '2px 0 0',
                      width: '18px',
                      height: '18px',
                      accentColor: '#FF7A1A',
                      flex: 'none',
                      cursor: 'pointer',
                    }}
                  />
                  <span>
                    {'Autorizo a HomeTecno a tratar mis datos personales para atender mi solicitud, según la '}
                    <a
                      href="#privacidad"
                      onClick={v.privOpen}
                      style={{ color: '#FF7A1A', textDecoration: 'underline' }}
                    >
                      política de tratamiento de datos
                    </a>
                    {' (Ley 1581 de 2012).'}
                  </span>
                </label>
                {v.cHomeWarn && (
                  <>
                    <span id="cHome-err" role="alert" style={{ fontSize: '12px', color: '#ff8a6a' }}>
                      Para continuar debes aceptar el tratamiento de tus datos.
                    </span>
                  </>
                )}
              </div>
              {v.homeSent && (
                <>
                  <span role="status" style={{ fontSize: '13px', color: '#7fe0a8' }}>
                    ¡Listo! Te escribimos pronto por WhatsApp.
                  </span>
                </>
              )}
              <button
                type="button"
                onClick={v.homeSend}
                style={{
                  height: '52px',
                  border: '0',
                  borderRadius: '999px',
                  background: v.accent,
                  color: '#14100c',
                  fontWeight: '600',
                  fontSize: '16px',
                  cursor: 'pointer',
                }}
              >
                Enviar mensaje →
              </button>
            </form>
          </section>
        </div>
      </div>
    </>
  );
}
