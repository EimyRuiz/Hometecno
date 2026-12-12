import { Fragment } from 'react';

// Página de microelectrónica: portada 3D, soluciones en placa, comparativa y proceso.
// `v` trae todos los datos y funciones que calcula App (renderVals).
export default function Micro({ v }) {
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {/* MICRO · PORTADA (unida a la barra) */}
        <section
          className="ht-glass"
          style={{
            position: 'relative',
            padding: '44px',
            borderRadius: '32px',
            border: '1px solid rgba(255,255,255,.2)',
            background:
              'linear-gradient(180deg,#111C30 0,#111C30 30px,rgba(11,18,32,0.86) 55%,rgba(11,18,32,0.72) 100%)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: '0 16px 40px rgba(0,0,0,.4)',
          }}
        >
          <div className="ht-hero-in">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h1 style={{ margin: '0', fontSize: '42px', lineHeight: '1.08', fontWeight: '800', color: '#F4F6FA' }}>
                Laboratorio de
                <br />
                <span style={{ color: v.accent }}>Microelectrónica</span>
              </h1>
              <p style={{ margin: '0', fontSize: '20px', color: '#c9d4e2' }}>Precisión a nivel de componente</p>
              <div
                className="ht-chips"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                  gap: '10px',
                  maxWidth: '460px',
                }}
              >
                {(v.microChips || []).map((m, i_m) => (
                  <Fragment key={i_m}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                        padding: '12px 16px',
                        borderRadius: '999px',
                        background: 'rgba(8,13,24,0.45)',
                        border: '1px solid rgba(150,170,200,.22)',
                        fontSize: '14px',
                      }}
                    >
                      {m.label}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#9fb0c3"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={m.icon} />
                      </svg>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '4/3',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,.2)',
                boxShadow: '0 20px 50px rgba(0,0,0,.45),0 0 40px rgba(31,95,168,.25)',
                background: '#0b1220',
              }}
            >
              <canvas
                className="ht-3d"
                data-ht-3d="1"
                data-kind="micro"
                data-src="/assets/3d/micro-tel.glb"
                role="img"
                aria-label="Modelo 3D: microscopio láser y brazo de soldadura reparando la placa de un celular. Arrastra para girarlo."
                style={{
                  position: 'absolute',
                  inset: '0',
                  width: '100%',
                  height: '100%',
                  display: 'block',
                  cursor: 'grab',
                  zIndex: '2',
                }}
              />
              <img
                className="ht-3d-fb"
                src="/assets/img/micro-hero-fallback.jpg"
                alt="placa bajo microscopio"
                style={{
                  position: 'absolute',
                  inset: '0',
                  height: '100%',
                  borderRadius: '24px',
                  background:
                    'radial-gradient(circle at 55% 50%,rgba(255,122,26,.22),transparent 60%),rgba(150,170,200,.05)',
                  border: '1px solid rgba(255,255,255,.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  left: '16px',
                  bottom: '12px',
                  zIndex: '3',
                  fontFamily: "'JetBrains Mono',monospace",
                  fontSize: '11px',
                  letterSpacing: '.12em',
                  color: '#9fb0c8',
                  pointerEvents: 'none',
                }}
              >
                // ARRASTRA PARA GIRAR
              </span>
            </div>
          </div>
        </section>
        {/* MICRO · SOLUCIONES EN PLACA */}
        <div className="ht-sec-h" style={{ marginTop: '48px' }}>
          <span className="ht-sec-n">01</span>
          <span className="ht-sec-l">SOLUCIONES EN PLACA</span>
          <span className="ht-sec-line" />
        </div>
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', textAlign: 'center' }}
          >
            <span
              style={{
                padding: '5px 14px',
                borderRadius: '999px',
                background: 'rgba(31,95,168,0.17)',
                border: '1px solid rgba(31,95,168,0.56)',
                color: '#1F5FA8',
                fontSize: '11px',
                fontWeight: '600',
                letterSpacing: '1px',
              }}
            >
              SERVICIOS DE ALTA COMPLEJIDAD
            </span>
            <h2 style={{ margin: '0', fontSize: '26px', fontWeight: '800' }}>Soluciones Avanzadas en Placa</h2>
            <p style={{ margin: '0', color: '#9fb0c3', fontSize: '15px' }}>
              Intervención de precisión en circuitos lógicos
            </p>
          </div>
          <div className="ht-2" style={{ alignItems: 'stretch' }}>
            <div
              className="ht-glass"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '14px',
                borderRadius: '26px',
                background:
                  'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                border: '1px solid rgba(255,255,255,.2)',
              }}
            >
              <img
                src="/assets/img/micro-placa-circuito.jpg"
                alt="diagrama de placa"
                style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  borderRadius: '18px',
                  background: 'rgba(150,170,200,.05)',
                  border: '1px solid rgba(255,255,255,.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div style={{ padding: '4px 8px 8px' }}>
                <strong style={{ fontSize: '17px' }}>Diagnóstico Avanzado y Schematics</strong>
                <p style={{ margin: '6px 0 0', fontSize: '13.5px', color: '#9fb0c3' }}>
                  Análisis de fallas complejas con diagramas y cámara térmica. Localización exacta de cortocircuitos.
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {(v.boardSvcs || []).map((b, i_b) => (
                <Fragment key={i_b}>
                  <div
                    className="ht-glass"
                    style={{
                      flex: '1',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      padding: '20px',
                      borderRadius: '22px',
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
                        width: '48px',
                        height: '48px',
                        borderRadius: '14px',
                        background: 'rgba(255,122,26,.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={b.color}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={b.icon} />
                      </svg>
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <strong style={{ fontSize: '16px' }}>{b.t}</strong>
                      <span style={{ fontSize: '13.5px', color: '#9fb0c3' }}>{b.d}</span>
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </section>
        {/* MICRO · COMPARATIVA */}
        <div className="ht-sec-h" style={{ marginTop: '48px' }}>
          <span className="ht-sec-n">02</span>
          <span className="ht-sec-l">DIAGNÓSTICO VS. CAMBIO</span>
          <span className="ht-sec-line" />
        </div>
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ margin: '0', fontSize: '26px', fontWeight: '800' }}>Diagnóstico vs. Cambio de Placa</h2>
            <p style={{ margin: '6px 0 0', color: '#9fb0c3', fontSize: '15px' }}>
              Por qué reparar a nivel componente es la decisión más inteligente
            </p>
          </div>
          <div
            className="ht-vs"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0,1fr) 40px minmax(0,1fr)',
              gap: '8px',
              alignItems: 'center',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '24px',
                borderRadius: '24px',
                background: 'rgba(120,40,30,.22)',
                border: '1px solid rgba(255,120,90,.35)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <strong style={{ fontSize: '17px' }}>Cambio de Placa Completa</strong>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(255,120,90,.18)',
                    color: '#ffb3a1',
                    fontSize: '11.5px',
                  }}
                >
                  Hasta [$PRECIO] COP
                </span>
              </div>
              {(v.cons || []).map((x, i_x) => (
                <Fragment key={i_x}>
                  <span style={{ display: 'flex', gap: '10px', fontSize: '14px', color: '#e8d6d2' }}>
                    <span aria-hidden="true" style={{ color: '#ff7a5a' }}>
                      ●
                    </span>
                    {x.t}
                  </span>
                </Fragment>
              ))}
            </div>
            <span style={{ textAlign: 'center', color: '#9fb0c3', fontSize: '14px', fontWeight: '600' }}>VS</span>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '24px',
                borderRadius: '24px',
                background: 'rgba(31,95,168,0.11)',
                border: '1px solid rgba(31,95,168,0.77)',
                boxShadow: '0 0 30px rgba(31,95,168,0.21)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <strong style={{ fontSize: '17px' }}>Reparación en Nuestro Laboratorio</strong>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(31,95,168,0.22)',
                    color: '#6f9fd8',
                    fontSize: '11.5px',
                  }}
                >
                  Ahorra hasta [X]%
                </span>
              </div>
              {(v.pros || []).map((x, i_x) => (
                <Fragment key={i_x}>
                  <span style={{ display: 'flex', gap: '10px', fontSize: '14px', color: '#6f9fd8' }}>
                    <span aria-hidden="true" style={{ color: '#1F5FA8' }}>
                      ✓
                    </span>
                    {x.t}
                  </span>
                </Fragment>
              ))}
            </div>
          </div>
          <span
            className="ht-glass"
            style={{
              padding: '10px 22px',
              borderRadius: '999px',
              background:
                'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
              border: '1px solid rgba(150,170,200,.25)',
              fontSize: '14px',
              color: '#c9d4e2',
            }}
          >
            <strong style={{ color: '#1F5FA8', fontSize: '18px' }}>[XX]%</strong>
            {' de éxito en equipos declarados irreparables'}
          </span>
        </section>
        {/* MICRO · PROCESO */}
        <div className="ht-sec-h" style={{ marginTop: '48px' }}>
          <span className="ht-sec-n">03</span>
          <span className="ht-sec-l">PROCESO</span>
          <span className="ht-sec-line" />
        </div>
        <section
          className="ht-glass"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '26px',
            padding: '34px',
            borderRadius: '30px',
            background: 'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
            border: '1px solid rgba(255,255,255,.2)',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ margin: '0', fontSize: '24px', fontWeight: '800' }}>Proceso Certificado en 4 Fases</h2>
            <p style={{ margin: '6px 0 0', color: '#9fb0c3', fontSize: '15px' }}>
              Trazabilidad y cuidado absoluto en cada reparación
            </p>
          </div>
          <div
            className="ht-g4"
            style={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
              gap: '20px',
            }}
          >
            <span
              aria-hidden="true"
              className="ht-line"
              style={{
                position: 'absolute',
                left: '12%',
                right: '12%',
                top: '64px',
                height: '2px',
                background: `linear-gradient(90deg,#1F5FA8,#1F5FA8 66%,${v.accent})`,
              }}
            />
            {(v.phases || []).map((ph, i_ph) => (
              <Fragment key={i_ph}>
                <div
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    textAlign: 'center',
                  }}
                >
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={v.accent}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={ph.icon} />
                  </svg>
                  <span
                    aria-hidden="true"
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: ph.dot,
                      boxShadow: `0 0 12px ${ph.dot}`,
                    }}
                  />
                  <strong style={{ fontSize: '15px' }}>
                    <span style={{ color: v.accent }}>{ph.n}.</span> {ph.t}
                  </strong>
                  <span style={{ fontSize: '13px', color: '#9fb0c3' }}>{ph.d}</span>
                </div>
              </Fragment>
            ))}
          </div>
        </section>
        {/* MICRO · EVALUACIÓN + LABORATORIO */}
        <div className="ht-sec-h" style={{ marginTop: '48px' }}>
          <span className="ht-sec-n">04</span>
          <span className="ht-sec-l">EVALUACIÓN TÉCNICA</span>
          <span className="ht-sec-line" />
        </div>
        <div className="ht-2" style={{ alignItems: 'stretch' }}>
          <form
            className="ht-glass"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              justifyContent: 'center',
              padding: '30px',
              borderRadius: '28px',
              background:
                'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
              border: '1px solid rgba(255,255,255,.2)',
            }}
          >
            <h2 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: '700' }}>Solicita Evaluación Técnica</h2>
            <label>
              <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
                Marca y modelo
              </span>
              <input
                placeholder="Marca y modelo"
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  height: '46px',
                  padding: '0 16px',
                  borderRadius: '12px',
                  border: '1px solid rgba(150,170,200,.25)',
                  background: 'rgba(8,13,24,0.55)',
                  color: '#F4F6FA',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
            </label>
            <label>
              <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
                Falla que presenta
              </span>
              <input
                placeholder="Falla que presenta"
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  height: '46px',
                  padding: '0 16px',
                  borderRadius: '12px',
                  border: '1px solid rgba(150,170,200,.25)',
                  background: 'rgba(8,13,24,0.55)',
                  color: '#F4F6FA',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
            </label>
            <button
              type="button"
              onClick={v.bkOpen}
              style={{
                height: '50px',
                border: '0',
                borderRadius: '12px',
                background: v.accent,
                color: '#14100c',
                fontWeight: '600',
                fontSize: '15px',
                cursor: 'pointer',
                boxShadow: '0 8px 24px rgba(255,122,26,.3)',
              }}
            >
              Agendar Diagnóstico en Medellín
            </button>
          </form>
          <div
            style={{
              position: 'relative',
              minHeight: '260px',
              borderRadius: '28px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,.2)',
              background: 'rgba(17,28,48,0.6)',
            }}
          >
            <img
              src="/assets/img/laboratorio.jpg"
              alt="Laboratorio"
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
                padding: '18px 24px',
                borderRadius: '0 30px 0 0',
                background: 'rgba(8,13,24,0.55)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              <strong style={{ fontSize: '15px' }}>Laboratorio en Sabaneta</strong>
              <span style={{ fontSize: '12px', color: '#9fb0c3' }}>
                Sin atención al público: recogemos tu equipo a domicilio
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
