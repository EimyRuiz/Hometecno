import { Fragment } from 'react';

// Página de servicios: portada, cifras, proceso, testimonios, FAQ y laboratorio.
// `v` trae todos los datos y funciones que calcula App (renderVals).
export default function Servicios({ v }) {
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* SERVICIOS · PORTADA (unida a la barra) */}
        <section
          id="servicios-top"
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
          <div
            className="ht-svc"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '16px' }}
          >
            <div
              className="ht-svc-txt"
              style={{
                gridColumn: 'span 2',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '16px',
                paddingRight: '12px',
              }}
            >
              <h1 style={{ margin: '0', fontSize: '40px', lineHeight: '1.08', fontWeight: '800', color: '#F4F6FA' }}>
                Nuestros Servicios
                <br />
                <span style={{ color: v.accent }}>Especializados</span>
              </h1>
              <p style={{ margin: '0', fontSize: '17px', color: '#c9d4e2', maxWidth: '440px' }}>
                Reparación y microelectrónica de alta precisión para dispositivos móviles.
              </p>
            </div>
            <div
              className="ht-card"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '10px',
                borderRadius: '22px',
                background: 'rgba(8,13,24,0.55)',
                border: `1px solid ${v.accent}`,
                boxShadow: '0 0 24px rgba(255,122,26,.25)',
                color: '#F4F6FA',
              }}
            >
              <img
                src="/assets/img/micro-display-capas.jpg"
                alt="Cambios de display"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  borderRadius: '16px',
                  background: 'rgba(150,170,200,.06)',
                  border: '1px solid rgba(255,255,255,.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  background: 'rgba(11,18,32,0.85)',
                  border: '1px solid rgba(150,170,200,.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 2h10v20H7zM11 18h2" />
                </svg>
              </span>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: '2px 6px 4px',
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: '500' }}>Cambios de display</span>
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
                  <path d="M12 3 3 8l9 5 9-5zM3 13l9 5 9-5" />
                </svg>
              </span>
            </div>
            <div
              className="ht-card"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '10px',
                borderRadius: '22px',
                background: 'rgba(8,13,24,0.55)',
                border: '1px solid rgba(150,170,200,.2)',
                color: '#F4F6FA',
              }}
            >
              <img
                src="/assets/img/micro-vidrio-templado.jpg"
                alt="Cambios de visores"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  borderRadius: '16px',
                  background: 'rgba(150,170,200,.06)',
                  border: '1px solid rgba(255,255,255,.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  background: 'rgba(11,18,32,0.85)',
                  border: '1px solid rgba(150,170,200,.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 2h10v20H7zM11 18h2" />
                </svg>
              </span>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: '2px 6px 4px',
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: '500' }}>Cambios de visores</span>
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
                  <path d="M7 2h10v20H7zM11 18h2" />
                </svg>
              </span>
            </div>
            <div
              className="ht-card"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '10px',
                borderRadius: '22px',
                background: 'rgba(8,13,24,0.55)',
                border: `1px solid ${v.accent}`,
                boxShadow: '0 0 24px rgba(255,122,26,.25)',
                color: '#F4F6FA',
              }}
            >
              <img
                src="/assets/img/micro-puerto-usbc.jpg"
                alt="Puertos de carga"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  borderRadius: '16px',
                  background: 'rgba(150,170,200,.06)',
                  border: '1px solid rgba(255,255,255,.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  background: 'rgba(11,18,32,0.85)',
                  border: '1px solid rgba(150,170,200,.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v14M8 6l4-4 4 4M7 12h10v4a5 5 0 0 1-10 0z" />
                </svg>
              </span>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: '2px 6px 4px',
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: '500' }}>Puertos de carga</span>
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
                  <path d="M12 2v14M8 6l4-4 4 4M7 12h10v4a5 5 0 0 1-10 0z" />
                </svg>
              </span>
            </div>
            <div
              className="ht-card"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '10px',
                borderRadius: '22px',
                background: 'rgba(8,13,24,0.55)',
                border: '1px solid rgba(150,170,200,.2)',
                color: '#F4F6FA',
              }}
            >
              <img
                src="/assets/img/micro-diagnostico-placa.jpg"
                alt="Micro electrónica"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  borderRadius: '16px',
                  background: 'rgba(150,170,200,.06)',
                  border: '1px solid rgba(255,255,255,.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  background: 'rgba(11,18,32,0.85)',
                  border: '1px solid rgba(150,170,200,.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
                </svg>
              </span>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: '2px 6px 4px',
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: '500' }}>
                  Micro electrónica
                  <span style={{ display: 'block', fontSize: '10.5px', color: '#9fb0c3', fontWeight: '400' }}>
                    (huella, sonido, táctil, micrófono)
                  </span>
                </span>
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
                  <path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
                </svg>
              </span>
            </div>
            <div
              className="ht-card"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '10px',
                borderRadius: '22px',
                background: 'rgba(8,13,24,0.55)',
                border: '1px solid rgba(150,170,200,.2)',
                color: '#F4F6FA',
              }}
            >
              <img
                src="/assets/img/micro-blindajes.jpg"
                alt="Blindajes"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  borderRadius: '16px',
                  background: 'rgba(150,170,200,.06)',
                  border: '1px solid rgba(255,255,255,.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  background: 'rgba(11,18,32,0.85)',
                  border: '1px solid rgba(150,170,200,.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4" />
                </svg>
              </span>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: '2px 6px 4px',
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: '500' }}>Blindajes</span>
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
                  <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4" />
                </svg>
              </span>
            </div>
            <div
              className="ht-card"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '10px',
                borderRadius: '22px',
                background: 'rgba(8,13,24,0.55)',
                border: '1px solid rgba(150,170,200,.2)',
                color: '#F4F6FA',
              }}
            >
              <img
                src="/assets/img/micro-candado-chip.jpg"
                alt="Bypass de cuentas"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  borderRadius: '16px',
                  background: 'rgba(150,170,200,.06)',
                  border: '1px solid rgba(255,255,255,.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '30px',
                  height: '30px',
                  borderRadius: '9px',
                  background: 'rgba(11,18,32,0.85)',
                  border: '1px solid rgba(150,170,200,.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={v.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0" />
                </svg>
              </span>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: '2px 6px 4px',
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: '500' }}>Bypass de cuentas</span>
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
                  <path d="M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0" />
                </svg>
              </span>
            </div>
          </div>
        </section>
        {/* SERVICIOS · CIFRAS */}
        <div className="ht-g4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '8px' }}>
          {(v.stats || []).map((st, i_st) => (
            <Fragment key={i_st}>
              <div
                className="ht-glass"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '18px 20px',
                  borderRadius: st.radius,
                  background:
                    'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                  border: '1px solid rgba(255,255,255,.2)',
                }}
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={st.color}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flex: 'none' }}
                >
                  <path d={st.icon} />
                </svg>
                <span style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                  <strong style={{ fontSize: st.size, color: st.titleColor }}>{st.t}</strong>
                  <span style={{ fontSize: '12.5px', color: '#c9d4e2' }}>{st.d}</span>
                </span>
              </div>
            </Fragment>
          ))}
        </div>
        {/* SERVICIOS · PROCESO */}
        <div className="ht-sec-h" style={{ marginTop: '48px' }}>
          <span className="ht-sec-n">01</span>
          <span className="ht-sec-l">PROCESO</span>
          <span className="ht-sec-line" />
        </div>
        <section style={{ display: 'flex', flexDirection: 'column', gap: '22px', padding: '8px 0' }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ margin: '0', fontSize: '26px', fontWeight: '800' }}>
              {'Nuestro Proceso de '}
              <span style={{ color: '#1F5FA8' }}>Reparación</span>
            </h2>
            <p style={{ margin: '6px 0 0', color: '#9fb0c3', fontSize: '15px' }}>Paso a paso con máxima precisión</p>
          </div>
          <div
            className="ht-g4"
            style={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
              gap: '24px',
            }}
          >
            <span
              aria-hidden="true"
              className="ht-line"
              style={{
                position: 'absolute',
                left: '10%',
                right: '10%',
                top: '50%',
                height: '2px',
                background: 'linear-gradient(90deg,rgba(31,95,168,0.14),rgba(31,95,168,0.7),rgba(31,95,168,0.14))',
              }}
            />
            {(v.process || []).map((pr, i_pr) => (
              <Fragment key={i_pr}>
                <div
                  className="ht-glass"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    textAlign: 'center',
                    padding: '26px 18px',
                    borderRadius: '26px',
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
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      background: 'rgba(255,122,26,.14)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={v.accent}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={pr.icon} />
                    </svg>
                  </span>
                  <strong style={{ fontSize: '15px' }}>{pr.t}</strong>
                  <span style={{ fontSize: '13px', color: '#9fb0c3' }}>{pr.d}</span>
                </div>
              </Fragment>
            ))}
          </div>
        </section>
        {/* SERVICIOS · TESTIMONIOS */}
        <div className="ht-sec-h" style={{ marginTop: '48px' }}>
          <span className="ht-sec-n">02</span>
          <span className="ht-sec-l">CLIENTES</span>
          <span className="ht-sec-line" />
        </div>
        <section style={{ display: 'flex', flexDirection: 'column', gap: '22px', padding: '8px 0' }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ margin: '0', fontSize: '26px', fontWeight: '800' }}>
              {'Lo que dicen '}
              <span style={{ color: '#1F5FA8' }}>nuestros clientes</span>
            </h2>
            <p style={{ margin: '6px 0 0', color: '#9fb0c3', fontSize: '15px' }}>
              Confianza y respaldo de nuestra comunidad
            </p>
          </div>
          <div
            className="ht-g3"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '16px' }}
          >
            {(v.reviews || []).map((rv, i_rv) => (
              <Fragment key={i_rv}>
                <div
                  className="ht-glass"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    padding: '24px',
                    borderRadius: '26px',
                    background:
                      'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                    border: '1px solid rgba(255,255,255,.2)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '-1px',
                      left: '30%',
                      width: '40%',
                      height: '3px',
                      borderRadius: '3px',
                      background: v.accent,
                    }}
                  />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        background: '#24344a',
                        border: '1px dashed rgba(150,170,200,.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        color: '#9fb0c3',
                      }}
                    >
                      Foto
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column' }}>
                      <strong style={{ fontSize: '14px' }}>{rv.name}</strong>
                      <span
                        style={{ color: '#ffb020', fontSize: '14px', letterSpacing: '2px' }}
                        aria-label="5 estrellas"
                      >
                        ★★★★★
                      </span>
                    </span>
                  </div>
                  <p style={{ margin: '0', fontSize: '13.5px', lineHeight: '1.5', color: '#c9d4e2' }}>{rv.text}</p>
                </div>
              </Fragment>
            ))}
          </div>
        </section>
        {/* SERVICIOS · FAQ */}
        <div className="ht-sec-h" style={{ marginTop: '48px' }}>
          <span className="ht-sec-n">03</span>
          <span className="ht-sec-l">PREGUNTAS FRECUENTES</span>
          <span className="ht-sec-line" />
        </div>
        <section style={{ display: 'flex', flexDirection: 'column', gap: '18px', padding: '8px 0' }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ margin: '0', fontSize: '26px', fontWeight: '800' }}>
              {'Preguntas '}
              <span style={{ color: '#1F5FA8' }}>Frecuentes</span>
            </h2>
            <p style={{ margin: '6px 0 0', color: '#9fb0c3', fontSize: '15px' }}>
              Respuestas a tus dudas sobre reparaciones
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '820px', width: '100%', margin: '0 auto' }}>
            {(v.svcFaqs || []).map((q, i_q) => (
              <Fragment key={i_q}>
                <div
                  style={{
                    position: 'relative',
                    marginTop: q.mt,
                    borderRadius: '24px',
                    background: q.bg,
                    color: q.fg,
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
                      background: q.nub,
                    }}
                  />
                  <button
                    type="button"
                    onClick={q.toggle}
                    aria-expanded={q.open}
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
                    {q.q}
                    <span aria-hidden="true" style={{ flex: 'none', fontSize: '20px' }}>
                      {q.sign}
                    </span>
                  </button>
                  {q.open && (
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
                        {q.a}
                      </p>
                    </>
                  )}
                </div>
              </Fragment>
            ))}
          </div>
        </section>
        {/* SERVICIOS · LABORATORIO + LLAMADO */}
        <div className="ht-sec-h" style={{ marginTop: '48px' }}>
          <span className="ht-sec-n">04</span>
          <span className="ht-sec-l">COBERTURA Y CONTACTO</span>
          <span className="ht-sec-line" />
        </div>
        <section
          className="ht-lab"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)',
            gap: '16px',
            alignItems: 'end',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <h2 style={{ margin: '0', fontSize: '24px', fontWeight: '800' }}>
                {'Desde '}
                <span style={{ color: '#1F5FA8' }}>Sabaneta</span>
                {' a todo el Valle de Aburrá'}
              </h2>
              <p style={{ margin: '6px 0 0', color: '#9fb0c3', fontSize: '15px' }}>
                No tenemos local: recogemos y entregamos tu equipo a domicilio, y a empresas las visitamos
              </p>
            </div>
            <div
              className="ht-glass ht-2"
              style={{
                gap: '0',
                borderRadius: '26px',
                overflow: 'hidden',
                background:
                  'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                border: '1px solid rgba(255,255,255,.2)',
              }}
            >
              <div
                data-picture-slot=""
                style={{
                  minHeight: '180px',
                  background: 'rgba(17,28,48,0.6)',
                  color: '#8c9bb0',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                Mapa de cobertura
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  padding: '22px',
                  fontSize: '14px',
                  color: '#c9d4e2',
                }}
              >
                <strong style={{ fontSize: '16px', color: '#F4F6FA' }}>Zona de cobertura</strong>
                <span>Sabaneta, Envigado, Itagüí, Medellín y [OTROS MUNICIPIOS]</span>
                <span>
                  <strong style={{ color: '#F4F6FA' }}>Tel:</strong>
                  {' [TU TELÉFONO]'}
                </span>
                <span>
                  <strong style={{ color: '#F4F6FA' }}>Horario:</strong>
                  <br />
                  [DÍAS Y HORAS DE ATENCIÓN]
                </span>
              </div>
            </div>
          </div>
          <div
            className="ht-glass"
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              alignItems: 'stretch',
              textAlign: 'center',
              padding: '28px',
              borderRadius: '28px',
              background:
                'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
              border: '1px solid rgba(31,95,168,0.63)',
              boxShadow: '0 0 30px rgba(31,95,168,0.17)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-1px',
                left: '-1px',
                width: '56px',
                height: '56px',
                borderTop: `3px solid ${v.accent}`,
                borderLeft: `3px solid ${v.accent}`,
                borderRadius: '28px 0 0 0',
              }}
            />
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '-1px',
                right: '-1px',
                width: '56px',
                height: '56px',
                borderBottom: '3px solid #1F5FA8',
                borderRight: '3px solid #1F5FA8',
                borderRadius: '0 0 28px 0',
              }}
            />
            <h2 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: '800' }}>
              ¿Listo para reparar tu dispositivo?
            </h2>
            <button
              type="button"
              onClick={v.bkOpen}
              style={{
                height: '48px',
                border: '0',
                borderRadius: '14px',
                background: v.accent,
                color: '#14100c',
                fontWeight: '600',
                fontSize: '15px',
                cursor: 'pointer',
              }}
            >
              Agendar Cita
            </button>
            <a
              href={v.waQuote}
              target="_blank"
              rel="noopener"
              style={{
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '14px',
                border: '1px solid rgba(150,170,200,.4)',
                color: '#F4F6FA',
                fontWeight: '600',
                fontSize: '15px',
              }}
            >
              Cotizar por WhatsApp
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
