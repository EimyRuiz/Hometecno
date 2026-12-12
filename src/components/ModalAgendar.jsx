import { Fragment } from 'react';

// Modal para agendar recogida (personas) o visita técnica (empresas).
// `v` trae todos los datos y funciones que calcula App (renderVals).
export default function ModalAgendar({ v }) {
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          top: '0',
          bottom: '0',
          zIndex: '70',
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
          onClick={v.bkClose}
          style={{
            position: 'absolute',
            inset: '0',
            border: '0',
            background: 'rgba(6,10,20,0.72)',
            backdropFilter: 'blur(6px)',
            cursor: 'pointer',
          }}
        />
        <div
          role="dialog"
          data-ht-dialog="1"
          aria-modal="true"
          aria-label={v.bkTitle}
          className="ht-bk"
          style={{
            position: 'relative',
            width: 'min(680px,100%)',
            maxHeight: `min(680px,${v.mH}px)`,
            overflow: 'auto',
            overscrollBehavior: 'contain',
            boxSizing: 'border-box',
            padding: '30px',
            borderRadius: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            background: 'linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02) 60%),rgba(11,18,32,0.95)',
            border: '1px solid rgba(31,95,168,0.49)',
            boxShadow: '0 0 0 1px rgba(255,122,26,.12),0 30px 80px rgba(0,0,0,.6),0 0 40px rgba(31,95,168,0.17)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingRight: '44px' }}>
            <span className="ht-mono" style={{ fontSize: '11px', letterSpacing: '3px', color: '#1F5FA8' }}>
              // AGENDA HOMETECNO
            </span>
            <h2 style={{ margin: '0', fontSize: '24px', fontWeight: '800' }}>{v.bkTitle}</h2>
            <p style={{ margin: '0', fontSize: '14px', color: '#c9d4e2' }}>
              {v.bkIntro}{' '}
              {v.bkAskQuote && (
                <>
                  {'¿Aún no sabes cuánto cuesta? '}
                  <a href="#cotizar" onClick={v.bkToQuote} style={{ color: v.accent, fontWeight: '600' }}>
                    Cotiza primero
                  </a>
                  .
                </>
              )}
            </p>
            {v.bkHasQuote && (
              <>
                <div
                  style={{
                    marginTop: '6px',
                    padding: '12px 14px',
                    borderRadius: '14px',
                    background: 'rgba(255,122,26,.1)',
                    border: '1px solid rgba(255,122,26,.4)',
                    fontSize: '13px',
                    color: '#F4F6FA',
                  }}
                >
                  <span
                    className="ht-mono"
                    style={{
                      display: 'block',
                      fontSize: '11px',
                      letterSpacing: '2px',
                      color: v.accent,
                      marginBottom: '4px',
                    }}
                  >
                    TU COTIZACIÓN
                  </span>
                  {v.bkQuote}
                </div>
              </>
            )}
            {v.bkIsVisit && (
              <>
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    marginTop: '8px',
                    fontSize: '12px',
                    letterSpacing: '1px',
                    color: '#a9b6c8',
                  }}
                >
                  EMPRESA Y NIT
                  <input
                    placeholder="Nombre de la empresa · NIT"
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
                      fontFamily: 'inherit',
                    }}
                  />
                </label>
              </>
            )}
          </div>
          <ol
            style={{
              listStyle: 'none',
              margin: '0',
              padding: '0',
              display: 'grid',
              gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
              gap: '8px',
            }}
          >
            {(v.bkSteps || []).map((st, i_st) => (
              <Fragment key={i_st}>
                <li
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    background: st.bg,
                    color: st.color,
                    border: `1px solid ${st.border}`,
                  }}
                >
                  <span className="ht-mono" style={{ fontWeight: '600' }}>
                    0{st.n}
                  </span>
                  {st.label}
                </li>
              </Fragment>
            ))}
          </ol>
          {v.bkS1 && (
            <>
              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px' }}
                className="ht-2"
              >
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '12px',
                    letterSpacing: '1px',
                    color: '#a9b6c8',
                  }}
                >
                  NOMBRE
                  <input
                    placeholder="Tu nombre"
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
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '12px',
                    letterSpacing: '1px',
                    color: '#a9b6c8',
                  }}
                >
                  WHATSAPP
                  <input
                    placeholder="300 000 0000"
                    inputMode="tel"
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
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '12px', letterSpacing: '1px', color: '#a9b6c8' }}>EQUIPO</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {(v.bkDevices || []).map((x, i_x) => (
                    <Fragment key={i_x}>
                      <button
                        type="button"
                        onClick={x.pick}
                        aria-pressed={x.on}
                        style={{
                          padding: '9px 14px',
                          borderRadius: '12px',
                          fontSize: '13px',
                          cursor: 'pointer',
                          background: x.bg,
                          color: x.color,
                          border: `1px solid ${x.border}`,
                        }}
                      >
                        {x.label}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </div>
              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  color: '#a9b6c8',
                }}
              >
                MARCA Y MODELO
                <input
                  placeholder="Ej: Samsung A54, HP 240 G8…"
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
              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  color: '#a9b6c8',
                }}
              >
                ¿QUÉ LE PASA?
                <textarea
                  rows="3"
                  placeholder="Cuéntanos brevemente la falla"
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
                    height: 'auto',
                    padding: '12px 16px',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                />
              </label>
              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  color: '#a9b6c8',
                }}
              >
                {v.bkAddrLabel}
                <input
                  placeholder="Barrio, dirección y referencia"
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
                    onClick={v.cBkToggle}
                    aria-describedby="cBk-err"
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
                {v.cBkWarn && (
                  <>
                    <span id="cBk-err" role="alert" style={{ fontSize: '12px', color: '#ff8a6a' }}>
                      Para continuar debes aceptar el tratamiento de tus datos.
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={v.bkNext}
                style={{
                  height: '50px',
                  border: '0',
                  borderRadius: '14px',
                  background: v.accent,
                  color: '#14100c',
                  fontWeight: '700',
                  fontSize: '15px',
                  cursor: 'pointer',
                  boxShadow: '0 8px 24px rgba(255,122,26,.3)',
                }}
              >
                Siguiente: elegir fecha
              </button>
            </>
          )}
          {v.bkS2 && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '12px', letterSpacing: '1px', color: '#a9b6c8' }}>DÍA</span>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(6,minmax(0,1fr))', gap: '8px' }}
                  className="ht-days"
                >
                  {(v.bkDays || []).map((x, i_x) => (
                    <Fragment key={i_x}>
                      <button
                        type="button"
                        onClick={x.pick}
                        aria-pressed={x.on}
                        style={{
                          padding: '9px 14px',
                          borderRadius: '12px',
                          fontSize: '13px',
                          cursor: 'pointer',
                          background: x.bg,
                          color: x.color,
                          border: `1px solid ${x.border}`,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '2px',
                          padding: '10px 4px',
                        }}
                      >
                        <span style={{ fontSize: '11px', textTransform: 'uppercase', opacity: '.75' }}>{x.wd}</span>
                        <strong className="ht-mono" style={{ fontSize: '18px' }}>
                          {x.d}
                        </strong>
                        <span style={{ fontSize: '11px', opacity: '.75' }}>{x.m}</span>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '12px', letterSpacing: '1px', color: '#a9b6c8' }}>FRANJA</span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '8px' }}>
                  {(v.bkSlots || []).map((x, i_x) => (
                    <Fragment key={i_x}>
                      <button
                        type="button"
                        onClick={x.pick}
                        aria-pressed={x.on}
                        style={{
                          padding: '9px 14px',
                          borderRadius: '12px',
                          fontSize: '13px',
                          cursor: 'pointer',
                          background: x.bg,
                          color: x.color,
                          border: `1px solid ${x.border}`,
                        }}
                      >
                        {x.label}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <span style={{ fontSize: '12px', color: '#8c9bb0' }}>
                  Horario de atención: [HORARIO DE ATENCIÓN]. Te confirmamos la hora exacta por WhatsApp.
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  background: 'rgba(31,95,168,0.1)',
                  border: '1px dashed rgba(31,95,168,0.56)',
                  fontSize: '13px',
                  color: '#c9d4e2',
                }}
              >
                <span className="ht-mono" style={{ fontSize: '11px', letterSpacing: '2px', color: '#1F5FA8' }}>
                  RESUMEN
                </span>
                {v.bkSummary}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr)', gap: '10px' }}>
                <button
                  type="button"
                  onClick={v.bkBack}
                  style={{
                    height: '50px',
                    padding: '0 20px',
                    borderRadius: '14px',
                    border: '1px solid rgba(150,170,200,.4)',
                    background: 'transparent',
                    color: '#F4F6FA',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Atrás
                </button>
                <button
                  type="button"
                  onClick={v.bkConfirm}
                  style={{
                    height: '50px',
                    border: '0',
                    borderRadius: '14px',
                    background: v.accent,
                    color: '#14100c',
                    fontWeight: '700',
                    fontSize: '15px',
                    cursor: 'pointer',
                    boxShadow: '0 8px 24px rgba(255,122,26,.3)',
                  }}
                >
                  {v.bkConfirmLabel}
                </button>
              </div>
            </>
          )}
          {v.bkS3 && (
            <>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '10px',
                  padding: '14px 0',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(61,220,132,.12)',
                    border: '2px solid #3ddc84',
                    boxShadow: '0 0 30px rgba(61,220,132,.35)',
                  }}
                >
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3ddc84"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </div>
                <h3 style={{ margin: '0', fontSize: '20px' }}>{v.bkDoneTitle}</h3>
                <p style={{ margin: '0', fontSize: '14px', color: '#c9d4e2', maxWidth: '420px' }}>
                  {v.bkSummary}. Te escribimos por WhatsApp para confirmar la hora exacta.
                </p>
                <button
                  type="button"
                  onClick={v.bkClose}
                  style={{
                    marginTop: '6px',
                    height: '46px',
                    padding: '0 28px',
                    border: '0',
                    borderRadius: '14px',
                    background: v.accent,
                    color: '#14100c',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Listo
                </button>
              </div>
            </>
          )}
          <button
            type="button"
            onClick={v.bkClose}
            aria-label="Cerrar"
            style={{
              position: 'absolute',
              top: '14px',
              right: '14px',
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
  );
}
