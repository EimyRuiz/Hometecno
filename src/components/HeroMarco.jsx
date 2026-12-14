import { Fragment, useId } from 'react';

// Marco compartido de los heros (Inicio, Servicios, Micro y Cotizar): mismo diseño que el de Inicio.
// Tarjeta unida a la barra, cielo estrellado, malla hexagonal con órbitas, etiquetas de laboratorio
// y escala que se ajusta al ancho Y al alto de la pantalla (--ht-u / --ht-t, ver .ht-hero en styles.css).

// Cada medida del hero es px * --ht-u (contenido) o px * --ht-t (texto). En celular ambas valen 1px.
export const fl = (px) => `calc(${px} * var(--ht-u, 1px))`;
export const ft = (px) => `calc(${px} * var(--ht-t, 1px))`;

// Tipografía de los heros
export const heroH1 = {
  margin: '0',
  fontSize: ft(48),
  lineHeight: '1.05',
  fontWeight: '800',
  color: '#F4F6FA',
  letterSpacing: '-.5px',
};
export const heroSub = { margin: '-4px 0 10px', fontSize: ft(20), color: '#F4F6FA' };
// Título con una palabra larga ("Microelectrónica", "Especializados"): en celular se reduce lo justo para
// que la palabra quepa en el ancho de la tarjeta (~8.5em por palabra); en escritorio es igual a heroH1.
export const heroH1Largo = { ...heroH1, fontSize: `min(${ft(48)}, calc((100vw - 130px) / 8.5))` };
// Para un párrafo descriptivo (más largo que un lema) bajo el título
export const heroDesc = { margin: '0 0 6px', fontSize: ft(17), lineHeight: '1.5', color: '#c9d4e2', maxWidth: ft(520) };

// Chips de servicios del hero (2 columnas). items: [{ label, sub?, icon }]
export function HeroChips({ items, maxW = 500 }) {
  return (
    <div
      className="ht-chips"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
        gap: ft(12),
        maxWidth: ft(maxW),
      }}
    >
      {(items || []).map((c, i_c) => (
        <Fragment key={i_c}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: ft(10),
              minHeight: ft(48),
              boxSizing: 'border-box',
              padding: `${ft(10)} ${ft(16)}`,
              borderRadius: ft(14),
              background:
                'linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02)),rgba(8,13,24,0.5)',
              border: '1px solid rgba(190,210,235,.22)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.08)',
            }}
          >
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
              <span style={{ fontSize: ft(14), color: '#F4F6FA' }}>{c.label}</span>
              {c.sub && (
                <>
                  <span style={{ fontSize: ft(10), color: '#a9b6c8' }}>{c.sub}</span>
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
              style={{ flex: 'none', width: ft(16), height: ft(16) }}
            >
              <path d={c.icon} />
            </svg>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export default function HeroMarco({ id, codigo = 'LAB-01', pie, children }) {
  const hexId = 'htHex' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <section
      id={id}
      className="ht-glass ht-hero"
      style={{
        position: 'relative',
        padding: '44px 44px 64px',
        borderRadius: '32px',
        border: '1px solid rgba(255,255,255,.2)',
        background:
          'linear-gradient(180deg,#111C30 0,#111C30 30px,rgba(11,18,32,0.86) 55%,rgba(11,18,32,0.72) 100%)',
        // Sin backdrop-filter: algunos heros contienen un canvas 3D y el desenfoque se recalculaba en cada cuadro
        boxShadow: '0 16px 40px rgba(0,0,0,.4)',
      }}
    >
      <div
        aria-hidden="true"
        className="ht-hero-space"
        style={{
          position: 'absolute',
          inset: '0',
          borderRadius: '32px',
          pointerEvents: 'none',
          // opacidad: la escribe logica.js (applyHero) directo en el DOM al hacer scroll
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
            <pattern id={hexId} width="38.1" height="66" patternUnits="userSpaceOnUse">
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
          <rect width="100%" height="100%" fill={`url(#${hexId})`} />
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
        className="ht-mono ht-fx ht-hero-tag"
        aria-hidden="true"
        style={{
          position: 'absolute',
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
        <span>// {codigo}</span>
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
        {pie}
      </div>
      {/* Lado derecho del borde superior, a la altura de siempre (el hero baja --ht-drop por el lado del logo) */}
      <span className="ht-hero-ear" aria-hidden="true" />
      {children}
    </section>
  );
}
