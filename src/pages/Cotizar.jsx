import { Fragment } from 'react';

// Cotizador por pasos: equipo, marca/modelo, falla(s) y precio estimado.
// `v` trae todos los datos y funciones que calcula App (renderVals).
export default function Cotizar({ v }) {
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* COTIZAR · PORTADA (unida a la barra) */}
        <section
          className="ht-glass"
          style={{
            position: 'relative',
            padding: '44px 44px 60px',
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '12px',
                  letterSpacing: '4px',
                  color: '#c9d4e2',
                }}
              >
                <span style={{ width: '28px', height: '2px', background: v.accent }} />
                COTIZA TU SERVICIO
              </div>
              <h1 style={{ margin: '0', fontSize: '42px', lineHeight: '1.08', fontWeight: '800', color: '#F4F6FA' }}>
                Cotiza tu
                <br />
                <span style={{ color: v.accent }}>Reparación</span>
              </h1>
              <p style={{ margin: '0', fontSize: '17px', color: '#c9d4e2', maxWidth: '460px' }}>
                Cuéntanos qué le pasa a tu equipo y te enviamos precio y tiempo estimado, sin compromiso.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(v.perks || []).map((p, i_p) => (
                  <Fragment key={i_p}>
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '9px 14px',
                        borderRadius: '999px',
                        background: 'rgba(8,13,24,0.45)',
                        border: '1px solid rgba(150,170,200,.2)',
                        fontSize: '13px',
                      }}
                    >
                      <svg
                        width="16"
                        height="16"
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
                      {p.label}
                    </span>
                  </Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {(v.qSteps || []).map((st, i_st) => (
                <Fragment key={i_st}>
                  <div
                    style={{
                      position: 'relative',
                      marginTop: st.mt,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '20px 22px 20px 34px',
                      borderRadius: '24px',
                      background: st.bg,
                      color: st.fg,
                      boxShadow: '0 -8px 20px rgba(0,0,0,.3)',
                      border: '1px solid rgba(255,255,255,.2)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: '10px',
                        top: '22px',
                        width: '10px',
                        height: '26px',
                        borderRadius: '6px',
                        background: st.nub,
                      }}
                    />
                    <span
                      style={{
                        flex: 'none',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: st.numBg,
                        color: st.numFg,
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {st.n}
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column' }}>
                      <strong style={{ fontSize: '15px' }}>{st.t}</strong>
                      <span style={{ fontSize: '13px', opacity: '.75' }}>{st.d}</span>
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          <div
            className="ht-bite"
            style={{
              position: 'absolute',
              right: '0',
              bottom: '0',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 24px',
              borderRadius: '24px 0 31px 0',
              background: 'rgba(255,255,255,.035)',
              borderTop: '1px solid rgba(255,255,255,.2)',
              borderLeft: '1px solid rgba(255,255,255,.2)',
              fontSize: '13px',
              color: '#c9d4e2',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={v.accent}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            {'Respuesta en [TIEMPO DE RESPUESTA] '}
          </div>
        </section>
        {/* COTIZAR · FORMULARIO POR PASOS + RESUMEN */}
        <div
          className="ht-lab"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)',
            gap: '16px',
            alignItems: 'start',
          }}
        >
          <form
            className="ht-glass"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              padding: '32px',
              borderRadius: '32px',
              background:
                'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
              border: '1px solid rgba(255,255,255,.2)',
            }}
          >
            <div style={{ display: 'flex', gap: '6px' }} aria-hidden="true">
              {(v.qSteps || []).map((st, i_st) => (
                <Fragment key={i_st}>
                  <span style={{ flex: '1', height: '6px', borderRadius: '999px', background: st.bar }} />
                </Fragment>
              ))}
            </div>
            {v.qIs1 && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <h2 style={{ margin: '0', fontSize: '19px', fontWeight: '700' }}>¿Qué equipo quieres reparar?</h2>
                  <div
                    className="ht-g3"
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '10px' }}
                  >
                    {(v.qDevices || []).map((d, i_d) => (
                      <Fragment key={i_d}>
                        <button
                          type="button"
                          onClick={d.pick}
                          aria-pressed={d.on}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '20px 10px',
                            borderRadius: '22px',
                            background: d.bg,
                            border: d.border,
                            color: '#F4F6FA',
                            fontSize: '14px',
                            cursor: 'pointer',
                          }}
                        >
                          <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={d.stroke}
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d={d.icon} />
                          </svg>
                          {d.label}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  {v.qHasCat && (
                    <>
                      <h2 style={{ margin: '6px 0 0', fontSize: '16px', fontWeight: '700' }}>Marca y modelo</h2>
                      <label style={{ position: 'relative', display: 'block' }}>
                        <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
                          Buscar marca o modelo
                        </span>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#9fb0c3"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                          style={{ position: 'absolute', left: '18px', top: '15px' }}
                        >
                          <circle cx="11" cy="11" r="7" />
                          <path d="m20 20-3.5-3.5" />
                        </svg>
                        <input
                          type="search"
                          onChange={v.qSearchIn}
                          value={v.qSearchVal}
                          placeholder={v.qSearchPh}
                          style={{
                            width: '100%',
                            boxSizing: 'border-box',
                            height: '48px',
                            padding: '0 18px 0 46px',
                            borderRadius: '999px',
                            border: '1px solid rgba(150,170,200,.25)',
                            background: 'rgba(8,13,24,0.55)',
                            color: '#F4F6FA',
                            fontSize: '14px',
                            outline: 'none',
                            fontFamily: 'inherit',
                          }}
                        />
                      </label>
                      {v.qSearching && (
                        <>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {(v.qResults || []).map((x, i_x) => (
                              <Fragment key={i_x}>
                                <button
                                  type="button"
                                  onClick={x.pick}
                                  style={{
                                    padding: '10px 16px',
                                    borderRadius: '999px',
                                    background: x.bg,
                                    border: x.border,
                                    color: x.fg,
                                    fontSize: '14px',
                                    cursor: 'pointer',
                                    fontFamily: 'inherit',
                                  }}
                                >
                                  {x.label}
                                </button>
                              </Fragment>
                            ))}
                            {v.qNoResults && (
                              <>
                                <span style={{ fontSize: '14px', color: '#c9d4e2', padding: '8px 4px' }}>
                                  No encontramos “{v.qSearchVal}” en la lista.
                                </span>
                              </>
                            )}
                          </div>
                        </>
                      )}
                      {v.qNotSearching && (
                        <>
                          <span style={{ fontSize: '13px', color: '#8c9bb0' }}>o elige una marca:</span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {(v.qBrands || []).map((x, i_x) => (
                              <Fragment key={i_x}>
                                <button
                                  type="button"
                                  onClick={x.pick}
                                  aria-pressed={x.on}
                                  style={{
                                    padding: '10px 16px',
                                    borderRadius: '999px',
                                    background: x.bg,
                                    border: x.border,
                                    color: x.fg,
                                    fontSize: '14px',
                                    cursor: 'pointer',
                                    fontFamily: 'inherit',
                                  }}
                                >
                                  {x.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </>
                      )}
                      {v.qShowModels && (
                        <>
                          <h2 style={{ margin: '6px 0 0', fontSize: '16px', fontWeight: '700' }}>Modelo</h2>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {(v.qModels || []).map((x, i_x) => (
                              <Fragment key={i_x}>
                                <button
                                  type="button"
                                  onClick={x.pick}
                                  aria-pressed={x.on}
                                  style={{
                                    padding: '10px 16px',
                                    borderRadius: '999px',
                                    background: x.bg,
                                    border: x.border,
                                    color: x.fg,
                                    fontSize: '14px',
                                    cursor: 'pointer',
                                    fontFamily: 'inherit',
                                  }}
                                >
                                  {x.label}
                                </button>
                              </Fragment>
                            ))}
                            <button
                              type="button"
                              onClick={v.qNoModel}
                              aria-pressed={v.qNoModelOn}
                              style={{
                                padding: '10px 16px',
                                borderRadius: '999px',
                                background: 'transparent',
                                border: '1px dashed rgba(150,170,200,.5)',
                                color: '#c9d4e2',
                                fontSize: '14px',
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                              }}
                            >
                              Mi modelo no está
                            </button>
                          </div>
                        </>
                      )}
                      {v.qAuto && (
                        <>
                          <div
                            role="status"
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              padding: '12px 16px',
                              borderRadius: '16px',
                              background: 'rgba(255,122,26,.1)',
                              border: '1px solid rgba(255,122,26,.4)',
                              fontSize: '14px',
                            }}
                          >
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke={v.accent}
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="m5 12 5 5 9-10" />
                            </svg>
                            <span>
                              {v.qPickedLabel}
                              {' · '}
                              <strong>{v.qTierLabel}</strong>
                            </span>
                          </div>
                        </>
                      )}
                    </>
                  )}
                </div>
              </>
            )}
            {v.qIs2 && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <h2 style={{ margin: '0', fontSize: '19px', fontWeight: '700' }}>¿Qué le pasa?</h2>
                  <p style={{ margin: '0', fontSize: '14px', color: '#9fb0c3' }}>Puedes elegir varias opciones.</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {(v.qIssues || []).map((x, i_x) => (
                      <Fragment key={i_x}>
                        <button
                          type="button"
                          onClick={x.toggle}
                          aria-pressed={x.on}
                          style={{
                            padding: '11px 18px',
                            borderRadius: '999px',
                            background: x.bg,
                            border: x.border,
                            color: x.fg,
                            fontSize: '14px',
                            cursor: 'pointer',
                          }}
                        >
                          {x.label}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <label
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '14px 18px',
                      borderRadius: '22px',
                      border: '1px solid rgba(150,170,200,.25)',
                      background: 'rgba(8,13,24,0.55)',
                    }}
                  >
                    <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>
                      Describe la falla
                    </span>
                    <textarea
                      rows="3"
                      placeholder="Describe la falla (opcional): desde cuándo, si se cayó o se mojó…"
                      style={{
                        flex: '1',
                        minWidth: '0',
                        background: 'transparent',
                        border: '0',
                        outline: 'none',
                        color: '#F4F6FA',
                        fontSize: '14px',
                        resize: 'vertical',
                      }}
                    />
                  </label>
                </div>
              </>
            )}
            {v.qIs3 && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <h2 style={{ margin: '0', fontSize: '19px', fontWeight: '700' }}>Tu precio estimado</h2>
                    <span
                      className="ht-mono"
                      style={{
                        padding: '6px 12px',
                        borderRadius: '999px',
                        background: 'rgba(31,95,168,.18)',
                        border: '1px solid rgba(31,95,168,.5)',
                        fontSize: '12px',
                        letterSpacing: '1px',
                      }}
                    >
                      {v.qCode}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '20px',
                      border: '1px solid rgba(150,170,200,.22)',
                      overflow: 'hidden',
                    }}
                  >
                    {(v.qLines || []).map((l, i_l) => (
                      <Fragment key={i_l}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '12px',
                            padding: '13px 18px',
                            borderBottom: '1px solid rgba(150,170,200,.12)',
                            fontSize: '14px',
                          }}
                        >
                          <span style={{ color: '#c9d4e2' }}>{l.label}</span>
                          <strong style={{ whiteSpace: 'nowrap' }}>{l.price}</strong>
                        </div>
                      </Fragment>
                    ))}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '12px',
                        padding: '13px 18px',
                        borderBottom: '1px solid rgba(150,170,200,.12)',
                        fontSize: '14px',
                      }}
                    >
                      <span style={{ color: '#c9d4e2' }}>Diagnóstico</span>
                      <strong>[VALOR DIAGNÓSTICO]</strong>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '12px',
                        padding: '13px 18px',
                        borderBottom: '1px solid rgba(150,170,200,.12)',
                        fontSize: '14px',
                      }}
                    >
                      <span style={{ color: '#c9d4e2' }}>Recogida y entrega a domicilio</span>
                      <strong>[VALOR DOMICILIO]</strong>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '12px',
                        padding: '16px 18px',
                        background: 'rgba(255,122,26,.1)',
                      }}
                    >
                      <span style={{ fontWeight: '700' }}>Total estimado</span>
                      <strong style={{ fontSize: '20px', color: v.accent, whiteSpace: 'nowrap' }}>{v.qTotal}</strong>
                    </div>
                  </div>
                  <p style={{ margin: '0', fontSize: '12.5px', color: '#8c9bb0' }}>
                    Es un valor de referencia. El precio final te lo confirmamos después de revisar tu equipo, antes de
                    reparar. [PRECIOS DE EJEMPLO: reemplazar por la tabla real]
                  </p>
                  <div className="ht-2" style={{ gap: '10px' }}>
                    <button
                      type="button"
                      onClick={v.qPickup}
                      style={{
                        height: '52px',
                        border: '0',
                        borderRadius: '999px',
                        background: v.accent,
                        color: '#14100c',
                        fontWeight: '700',
                        fontSize: '15px',
                        cursor: 'pointer',
                        boxShadow: '0 8px 24px rgba(255,122,26,.3)',
                        fontFamily: 'inherit',
                      }}
                    >
                      Agendar recogida →
                    </button>
                    <a
                      href={v.waEstimate}
                      target="_blank"
                      rel="noopener"
                      style={{
                        height: '52px',
                        borderRadius: '999px',
                        border: '1px solid rgba(37,211,102,.6)',
                        background: 'rgba(37,211,102,.08)',
                        color: '#F4F6FA',
                        fontWeight: '600',
                        fontSize: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                      }}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#25D366"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 20l1.3-4A8 8 0 1 1 8 19z" />
                      </svg>
                      Confirmar por WhatsApp
                    </a>
                  </div>
                </div>
              </>
            )}
            {v.qToWa && (
              <>
                <div
                  role="status"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    padding: '18px 20px',
                    borderRadius: '20px',
                    background: 'rgba(37,211,102,.08)',
                    border: '1px solid rgba(37,211,102,.45)',
                  }}
                >
                  <span style={{ fontSize: '14px', color: '#F4F6FA', lineHeight: '1.5' }}>{v.qWaWhy}</span>
                  <a
                    href={v.waRoute}
                    target="_blank"
                    rel="noopener"
                    style={{
                      alignSelf: 'flex-start',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      height: '48px',
                      padding: '0 22px',
                      borderRadius: '999px',
                      background: '#25D366',
                      color: '#06210f',
                      fontWeight: '700',
                      fontSize: '15px',
                      textDecoration: 'none',
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 20l1.3-4A8 8 0 1 1 8 19z" />
                    </svg>
                    Cotizar por WhatsApp
                  </a>
                </div>
              </>
            )}
            {v.qShowNav && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={v.qBack}
                    style={{
                      visibility: v.qBackVis,
                      padding: '13px 22px',
                      borderRadius: '999px',
                      border: '1px solid rgba(150,170,200,.35)',
                      background: 'transparent',
                      color: '#F4F6FA',
                      fontSize: '14px',
                      cursor: 'pointer',
                    }}
                  >
                    ← Atrás
                  </button>
                  <button
                    type="button"
                    onClick={v.qNext}
                    style={{
                      visibility: v.qNextVis,
                      padding: '13px 26px',
                      border: '0',
                      borderRadius: '999px',
                      background: v.accent,
                      color: '#14100c',
                      fontWeight: '600',
                      fontSize: '15px',
                      cursor: 'pointer',
                      boxShadow: '0 8px 24px rgba(255,122,26,.3)',
                    }}
                  >
                    {v.qNextLabel}
                  </button>
                </div>
              </>
            )}
          </form>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                padding: '28px',
                borderRadius: '30px',
                background: '#F4F6FA',
                color: '#0B1220',
              }}
            >
              <span
                style={{
                  alignSelf: 'flex-start',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  background: 'rgba(8,13,24,0.55)',
                  color: '#F4F6FA',
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '1px',
                }}
              >
                TU COTIZACIÓN
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '12px', color: '#5a6a7e' }}>Equipo</span>
                <strong style={{ fontSize: '16px' }}>{v.qDeviceLabel}</strong>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '12px', color: '#5a6a7e' }}>Falla</span>
                <strong style={{ fontSize: '16px' }}>{v.qIssueLabel}</strong>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '12px', color: '#5a6a7e' }}>Categoría</span>
                <strong style={{ fontSize: '16px' }}>{v.qTierLabel}</strong>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  paddingTop: '12px',
                  borderTop: '1px dashed rgba(11,18,32,.2)',
                }}
              >
                <span style={{ fontSize: '12px', color: '#5a6a7e' }}>Estimado</span>
                <strong style={{ fontSize: '20px', color: '#c2540a' }}>{v.qTotal}</strong>
              </div>
            </div>
            <div
              className="ht-glass"
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '26px',
                borderRadius: '30px',
                background:
                  'linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.015) 60%),rgba(17,28,48,0.55)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14),0 12px 30px rgba(0,0,0,.35)',
                border: '1px solid rgba(255,255,255,.2)',
              }}
            >
              <a
                href={v.waPhotos}
                target="_blank"
                rel="noopener"
                aria-label="Escribir por WhatsApp"
                style={{
                  position: 'absolute',
                  top: '-16px',
                  right: '-16px',
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  background: v.accent,
                  border: '16px solid rgba(11,18,32,0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#14100c"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 20l1.3-4A8 8 0 1 1 8 19z" />
                </svg>
              </a>
              <h3 style={{ margin: '0', fontSize: '15px', fontWeight: '700', paddingRight: '50px' }}>
                ¿Prefieres hablar con nosotros?
              </h3>
              <p style={{ margin: '0', fontSize: '14px', color: '#9fb0c3' }}>
                Escríbenos por WhatsApp y envíanos fotos del daño.
              </p>
            </div>
            <div
              className="ht-glass"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '26px',
                borderRadius: '30px',
                background: 'linear-gradient(160deg,rgba(31,95,168,.22),rgba(31,95,168,.05) 70%),rgba(17,28,48,0.55)',
                border: '1px solid rgba(31,95,168,.5)',
              }}
            >
              <span className="ht-mono" style={{ fontSize: '11px', letterSpacing: '3px', color: '#7fb0ea' }}>
                // EMPRESAS
              </span>
              <h3 style={{ margin: '0', fontSize: '16px', fontWeight: '700' }}>¿Varios equipos en tu empresa?</h3>
              <p style={{ margin: '0', fontSize: '14px', color: '#9fb0c3' }}>
                Un técnico va a tu oficina, revisa los equipos y te entrega una cotización formal.
              </p>
              <button
                type="button"
                onClick={v.bkVisit}
                style={{
                  height: '46px',
                  borderRadius: '999px',
                  border: '1px solid rgba(244,246,250,.35)',
                  background: 'transparent',
                  color: '#F4F6FA',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                Solicitar visita técnica →
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
