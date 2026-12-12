// Modal con la política de tratamiento de datos (Ley 1581 de 2012).
// `v` trae todos los datos y funciones que calcula App (renderVals).
export default function ModalPrivacidad({ v }) {
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          top: '0',
          bottom: '0',
          zIndex: '80',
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
          onClick={v.privClose}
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
          aria-label="Política de tratamiento de datos"
          className="ht-bk"
          style={{
            position: 'relative',
            width: 'min(620px,100%)',
            maxHeight: `min(620px,${v.mH}px)`,
            overflow: 'auto',
            overscrollBehavior: 'contain',
            boxSizing: 'border-box',
            padding: '30px',
            borderRadius: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            background: 'linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02) 60%),rgba(11,18,32,0.95)',
            border: '1px solid rgba(31,95,168,0.49)',
            boxShadow: '0 30px 80px rgba(0,0,0,.6)',
            fontSize: '14px',
            lineHeight: '1.6',
            color: '#c9d4e2',
          }}
        >
          <button
            type="button"
            aria-label="Cerrar"
            onClick={v.privClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,.18)',
              background: 'transparent',
              color: '#F4F6FA',
              fontSize: '18px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
          <span className="ht-mono" style={{ fontSize: '11px', letterSpacing: '3px', color: '#1F5FA8' }}>
            // LEY 1581 DE 2012
          </span>
          <h2 style={{ margin: '0', fontSize: '22px', fontWeight: '800', color: '#F4F6FA', paddingRight: '44px' }}>
            Política de tratamiento de datos personales
          </h2>
          <p style={{ margin: '0' }}>
            <b style={{ color: '#F4F6FA' }}>Responsable:</b>
            {' HomeTecno · [NIT] · [CORREO DE CONTACTO] · [TELÉFONO]'}
          </p>
          <p style={{ margin: '0' }}>
            <b style={{ color: '#F4F6FA' }}>Para qué usamos tus datos:</b>
            {
              ' responder tus solicitudes, agendar visitas a domicilio, enviar cotizaciones y hacer seguimiento a la garantía de tu reparación.'
            }
          </p>
          <p style={{ margin: '0' }}>
            <b style={{ color: '#F4F6FA' }}>Tus derechos:</b>
            {
              ' conocer, actualizar, rectificar y pedir que eliminemos tus datos, y revocar esta autorización en cualquier momento escribiendo a [CORREO DE CONTACTO].'
            }
          </p>
          <p style={{ margin: '0', color: '#8fa0b6', fontSize: '13px' }}>
            [TEXTO COMPLETO DE LA POLÍTICA: pendiente de HomeTecno]
          </p>
        </div>
      </div>
    </>
  );
}
