# HomeTecno · Web (React + Vite)

Sitio web de HomeTecno: reparación de tecnología con recogida y entrega a domicilio desde Sabaneta (Valle de Aburrá).
Hecho con **React 19**, **Vite** y **three.js** (escenas 3D).

## Cómo abrirla en VS Code

Necesitas [Node.js](https://nodejs.org) 20 o más nuevo.

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:5173 y se recarga sola al guardar
```

Otros comandos:

- `npm run build`: genera la versión final en la carpeta `dist/` (esa es la que se sube al hosting).
- `npm run preview`: muestra la versión de `dist/` para revisarla antes de publicar.
- `npm run format`: ordena el código con Prettier.

## Estructura

```
index.html               Página base (fuentes, favicon, <div id="root">)
public/assets/img/       Fotos y logo
public/assets/3d/        Modelos 3D (phone.glb, micro-tel.glb)
src/main.jsx             Arranque de React y de las escenas 3D
src/App.jsx              Estructura general: encabezado, página activa, modales, pie y botón de WhatsApp
src/logica.js            Estado y lógica: navegación, cotizador, catálogo y precios, modales, enlaces de WhatsApp
src/pages/               Inicio, Servicios, Micro (microelectrónica) y Cotizar
src/components/          Encabezado, PiePagina, ModalAgendar, ModalPrivacidad
src/three/ht3d.js        Escenas 3D: celular del inicio ("Ver por dentro") y microscopio de Micro
src/styles.css           Estilos globales, animaciones y ajustes para celular
```

### Cómo se conectan

- `logica.js` guarda todo el estado (`view`, pasos del cotizador, modales…) y en `renderVals()` calcula
  un objeto `v` con los textos, listas, enlaces y funciones que usa la página.
- `App.jsx` llama a `renderVals()` y le pasa `v` a cada página y componente: `<Cotizar v={v} />`.
- Para cambiar un texto o diseño, edita el `.jsx` de la página. Para cambiar datos o comportamiento
  (precios, catálogo, número de WhatsApp), edita `logica.js`.
- Las escenas 3D se montan solas en cualquier `<canvas data-ht-3d>`; el modelo se elige con `data-src`
  y `data-kind="micro"` usa la escena del microscopio.

## Dónde cambiar lo más común

- Número de WhatsApp: busca `57XXXXXXXXXX` en `src/logica.js`.
- Catálogo de marcas/modelos, fallas y precios del cotizador: arreglo `CFG` en `src/logica.js`.
- Colores: azul noche `#0B1220`, naranja acción `#FF7A1A`, azul HomeTecno `#1F5FA8`, blanco `#F4F6FA`.
- Tipografía: Saira (Google Fonts, en `index.html`).

## Flujo de cotización (acordado)

1. Equipo → marca/modelo (buscador + botones). Cada modelo tiene su gama fija.
2. Falla(s) → **precio estimado** con un rango de ±8 % y el código HT-####.
3. "Agendar recogida" (el domicilio es solo para recoger y entregar) o "Confirmar por WhatsApp".
4. Va a WhatsApp si el equipo es "Otro", si la marca o el modelo no están en la lista o si la falla es "Otro".
5. Empresas: "Solicitar visita técnica" (el técnico va a la oficina).

El catálogo y los precios actuales son **de ejemplo**. Más adelante pueden venir de una base de datos
(Marca, Modelo, Gama, Precio por falla) administrable desde Django.

## Pendiente (datos de HomeTecno)

- Número de WhatsApp (hoy `57XXXXXXXXXX`), NIT y correo para la política de datos (Ley 1581).
- Valor del diagnóstico y del domicilio (el diagnóstico **no** es gratis).
- Tabla real de precios, tiempos y garantías, respuestas de las preguntas frecuentes y horario.
- Enlaces de Instagram y TikTok, y municipios de cobertura.
- Crédito o licencia del modelo `phone.glb` (Sketchfab).
