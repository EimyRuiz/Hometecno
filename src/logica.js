// Estado y lógica de toda la web (navegación, cotizador, catálogo, modales, WhatsApp).
// renderVals() calcula los valores `v` que usan las páginas y componentes.
import { Component } from 'react';

export default class HomeTecnoLogica extends Component {
  constructor(props) {
    super(props);
    this.state = {
      open: 2,
      view: 'inicio',
      svcOpen: 3,
      phase: 0,
      hl: -1,
      phoneHover: false,
      phoneOpen: false,
      navOpen: false,
      cHome: false,
      cBk: false,
      cQ: false,
      cHomeWarn: false,
      cBkWarn: false,
      cQWarn: false,
      homeSent: false,
      priv: false,
      devOpen: -1,
      bk: false,
      mY: 120,
      mH: 620,
      bkStep: 1,
      bkDevice: 0,
      bkMode: 0,
      bkDay: 0,
      bkSlot: 0,
      rx: 12,
      ry: -34,
      manual: false,
      dragging: false,
      qStep: 1,
      qSearch: '',
      qBrand: -1,
      qModelIdx: -1,
      qTier: 1,
      qCodeN: 0,
      bkQuote: '',
      qDevice: -1,
      qIssues: [],
      qContact: 0,
    };
  }
  componentDidMount() {
    // El scroll NO toca el estado de React: se escribe una vez por cuadro (requestAnimationFrame) y solo en
    // los elementos que lo usan (nunca en <html>: una variable o atributo en la raíz obliga a recalcular el
    // estilo de toda la página en cada cambio).
    //  - .ht-hdr--float en el <header> (classList), al cruzar el umbral.
    //  - opacidad de .ht-hero-space y clase .is-far en .ht-hero-txt (Inicio.jsx).
    this.scrollRaf = 0;
    this.scrollT = null;
    this.lastHp = -1;
    this.lastSc = null;
    // Pone/quita la clase del nav flotante directo en el DOM. React no la pisa porque el
    // className del <header> nunca cambia entre renders.
    this.applyHdr = () => {
      const hdr = document.getElementById('top');
      if (hdr) hdr.classList.toggle('ht-hdr--float', !!this.lastSc);
    };
    this.applyHero = () => {
      const hp = Math.max(0, this.lastHp);
      const space = document.querySelector('.ht-hero-space');
      if (space) space.style.opacity = String(0.8 + hp * 0.2);
      const txt = document.querySelector('.ht-hero-txt');
      if (txt) txt.classList.toggle('is-far', hp > 0.6);
    };
    this.applyScroll = () => {
      this.scrollRaf = 0;
      const t = this.scrollT && this.scrollT.scrollTop ? this.scrollT.scrollTop : 0;
      const y = Math.max(
        window.scrollY || 0,
        (document.scrollingElement && document.scrollingElement.scrollTop) || 0,
        t,
      );
      // Nav flotante: cambia solo al cruzar el umbral (~32px, justo antes de que el header sticky
      // empiece a quedarse quieto sobre el hero, así la unión pestaña–hero nunca se ve desalineada).
      const sc = y > 32;
      if (sc !== this.lastSc) {
        this.lastSc = sc;
        this.applyHdr();
      }
      const hp = Math.round(Math.min(1, Math.max(0, y / 380)) * 50) / 50;
      if (hp !== this.lastHp) {
        this.lastHp = hp;
        this.applyHero();
      }
    };
    this.onScroll = (e) => {
      this.scrollT = e && e.target && e.target.nodeType === 1 ? e.target : null;
      if (!this.scrollRaf) this.scrollRaf = requestAnimationFrame(this.applyScroll);
    };
    window.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
    this.applyScroll();
    this.onDragMove = (e) => {
      if (!this.drag) return;
      const dx = e.clientX - this.drag.x,
        dy = e.clientY - this.drag.y;
      this.setState({ ry: this.drag.ry + dx * 0.5, rx: Math.max(-75, Math.min(75, this.drag.rx - dy * 0.4)) });
    };
    this.onDragEnd = () => {
      if (this.drag) {
        this.drag = null;
        this.setState({ dragging: false });
      }
    };
    this.onWheelLock = (e) => {
      if (!(this.state.bk || this.state.devOpen >= 0)) return;
      const dlg = e.target && e.target.closest ? e.target.closest('[data-ht-dialog]') : null;
      if (!dlg) {
        e.preventDefault();
        return;
      }
      if (e.type === 'wheel') {
        const atTop = dlg.scrollTop <= 0 && e.deltaY < 0;
        const atEnd = dlg.scrollTop + dlg.clientHeight >= dlg.scrollHeight - 1 && e.deltaY > 0;
        if (atTop || atEnd) e.preventDefault();
      }
    };
    // wheel/touchmove NO pasivos solo mientras hay un modal abierto (ver syncWheelLock): si estuvieran
    // siempre, el navegador esperaría al hilo principal en cada giro de la rueda antes de desplazar.
    this.wheelLockOn = false;
    this.syncWheelLock = () => {
      const want = !!(this.state.bk || this.state.devOpen >= 0);
      if (want === this.wheelLockOn) return;
      this.wheelLockOn = want;
      const fn = want ? 'addEventListener' : 'removeEventListener';
      window[fn]('wheel', this.onWheelLock, { passive: false, capture: true });
      window[fn]('touchmove', this.onWheelLock, { passive: false, capture: true });
    };
    this.syncWheelLock();
    window.addEventListener('pointermove', this.onDragMove);
    window.addEventListener('pointerup', this.onDragEnd);
    // (Se quitó un setInterval que cada 2.2s hacía setState({ phase }) y re-renderizaba toda la App
    // para calcular valores L0–L5 que ningún componente usa.)
  }
  componentDidUpdate() {
    // Por si el <header> o el hero se volvieron a montar (p. ej. tras un cambio de vista): reaplica.
    this.applyHdr();
    this.applyHero();
    this.syncWheelLock();
  }
  componentWillUnmount() {
    window.removeEventListener('scroll', this.onScroll, { capture: true });
    if (this.scrollRaf) cancelAnimationFrame(this.scrollRaf);
    window.removeEventListener('pointermove', this.onDragMove);
    window.removeEventListener('wheel', this.onWheelLock, { capture: true });
    window.removeEventListener('touchmove', this.onWheelLock, { capture: true });
    window.removeEventListener('pointerup', this.onDragEnd);
  }
  devVals(goQuote) {
    const T = (a) => a.map((t) => ({ t }));
    const devs = [
      {
        title: 'Cámaras de seguridad',
        img: '/assets/img/servicio-camaras.jpg',
        q: 3,
        desc: 'Instalamos, configuramos y reparamos cámaras de seguridad para hogares y negocios.',
        items: T([
          'Instalación de cámaras IP y analógicas',
          'Configuración para verlas desde el celular',
          'Revisión de cableado y fuentes',
          'Reparación o cambio de cámaras dañadas',
        ]),
        issues: T(['Sin imagen', 'Visión nocturna falla', 'Se desconecta del Wi-Fi']),
      },
      {
        title: 'Portátiles y computadores',
        img: '/assets/img/servicio-portatil.jpg',
        q: 1,
        desc: 'Diagnóstico, mantenimiento y reparación de portátiles y computadores de escritorio.',
        items: T([
          'Mantenimiento preventivo y limpieza',
          'Cambio de pantalla, teclado y batería',
          'Formateo e instalación de programas',
          'Reparación de bisagras y puerto de carga',
        ]),
        issues: T(['No enciende', 'Se calienta', 'Está muy lento']),
      },
      {
        title: 'Impresoras',
        img: '/assets/img/servicio-impresora.jpg',
        q: 2,
        desc: 'Ponemos tu impresora a funcionar de nuevo, en casa o en la oficina.',
        items: T([
          'Mantenimiento y limpieza de cabezales',
          'Solución de atascos de papel',
          'Instalación de sistema de tinta continua',
          'Configuración en red Wi-Fi',
        ]),
        issues: T(['Imprime rayado', 'Se atasca el papel', 'El PC no la reconoce']),
      },
      {
        title: 'Placas y microelectrónica',
        img: '/assets/img/micro-placa-soldadura.jpg',
        q: 5,
        desc: 'Reparación a nivel de componente cuando otros dicen que el equipo no tiene arreglo.',
        items: T([
          'Reballing de CPU y memoria',
          'Reconstrucción de pistas rotas',
          'Tratamiento de equipos mojados',
          'Cambio de componentes SMD',
        ]),
        issues: T(['No enciende tras golpe o agua', 'Cortocircuito', 'Sin señal o sin audio']),
      },
    ];
    const o = this.state.devOpen;
    const out = { devOn: o >= 0, devClose: () => this.setState({ devOpen: -1 }) };
    devs.forEach((d, i) => {
      out['dev' + i] = (e) => this.setState({ devOpen: i, ...this.clickY(e) });
    });
    const d = devs[Math.max(0, o)];
    out.dev = {
      ...d,
      quote: (e) => {
        this.setState({ devOpen: -1, qDevice: d.q, qStep: 1 });
        goQuote(e);
      },
    };
    return out;
  }
  clickY(e) {
    // Coloca el modal dentro de la parte de la página que se ve en pantalla.
    try {
      const t = e && (e.currentTarget || e.target);
      const root = t && t.closest ? t.closest('[data-ht-root]') : document.querySelector('[data-ht-root]');
      if (!root) return { mY: 120, mH: 620 };
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      const visTop = Math.max(0, -r.top);
      const visBot = Math.min(r.height, vh - r.top);
      const gap = vh < 600 ? 10 : 20;
      const mH = Math.max(320, Math.round(visBot - visTop - gap * 2));
      return { mY: Math.round(visTop + gap), mH };
    } catch (_) {
      return { mY: 120, mH: 620 };
    }
  }
  bookVals(accent, goQuote) {
    const st = this.state;
    const on = (b) => ({
      bg: b ? 'rgba(255,122,26,.16)' : 'rgba(8,13,24,0.55)',
      color: b ? '#F4F6FA' : '#c9d4e2',
      border: b ? accent : 'rgba(150,170,200,.25)',
      on: b ? 'true' : 'false',
    });
    const devices = ['Celular', 'Portátil / PC', 'Impresora', 'Cámaras', 'Placa / micro', 'Otro'];
    const slots = ['Mañana', 'Mediodía', 'Tarde'];
    const days = [];
    const base = new Date();
    for (let i = 1; i <= 6; i++) {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      days.push({
        wd: d.toLocaleDateString('es-CO', { weekday: 'short' }).replace('.', ''),
        d: String(d.getDate()),
        m: d.toLocaleDateString('es-CO', { month: 'short' }).replace('.', ''),
        full: d.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }),
      });
    }
    const steps = ['Tus datos', 'Fecha y hora', 'Listo'];
    const close = () => this.setState({ bk: false });
    return {
      bkOn: st.bk,
      bkOpen: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.setState({ bk: true, bkStep: 1, bkMode: 0, bkQuote: '', cBk: false, cBkWarn: false, ...this.clickY(e) });
      },
      bkVisit: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.setState({ bk: true, bkStep: 1, bkMode: 1, bkQuote: '', cBk: false, cBkWarn: false, ...this.clickY(e) });
      },
      bkTitle: st.bkMode === 1 ? 'Solicitar visita técnica' : 'Agendar recogida',
      bkIntro:
        st.bkMode === 1
          ? 'Para empresas: un técnico va a tu oficina a revisar los equipos.'
          : 'Pasamos por tu equipo, lo reparamos en nuestro laboratorio y te lo devolvemos.',
      bkAskQuote: st.bkMode !== 1 && !st.bkQuote,
      bkHasQuote: !!st.bkQuote,
      bkQuote: st.bkQuote || '',
      bkIsVisit: st.bkMode === 1,
      bkAddrLabel: st.bkMode === 1 ? 'DIRECCIÓN DE LA EMPRESA' : 'DIRECCIÓN DE RECOGIDA',
      bkConfirmLabel: st.bkMode === 1 ? 'Solicitar visita' : 'Confirmar recogida',
      bkDoneTitle: st.bkMode === 1 ? '¡Visita solicitada!' : '¡Recogida agendada!',
      bkClose: close,
      bkToQuote: (e) => {
        close();
        goQuote(e);
      },
      bkS1: st.bkStep === 1,
      bkS2: st.bkStep === 2,
      bkS3: st.bkStep === 3,
      bkNext: () => {
        if (!this.state.cBk) return this.setState({ cBkWarn: true });
        this.setState({ bkStep: 2, cBkWarn: false });
      },
      bkBack: () => this.setState({ bkStep: 1 }),
      bkConfirm: () => this.setState({ bkStep: 3 }),
      bkSteps: steps.map((label, i) => ({ label, n: i + 1, ...on(st.bkStep === i + 1) })),
      bkDevices: devices.map((label, i) => ({
        label,
        ...on(st.bkDevice === i),
        pick: () => this.setState({ bkDevice: i }),
      })),
      bkDays: days.map((d, i) => ({ ...d, ...on(st.bkDay === i), pick: () => this.setState({ bkDay: i }) })),
      bkSlots: slots.map((label, i) => ({ label, ...on(st.bkSlot === i), pick: () => this.setState({ bkSlot: i }) })),
      bkSummary:
        devices[st.bkDevice] +
        ' · ' +
        days[st.bkDay].full +
        ' ' +
        ['en la mañana', 'al mediodía', 'en la tarde'][st.bkSlot] +
        (st.bkMode === 1 ? ' · visita técnica' : ' · recogida a domicilio'),
    };
  }
  phoneVals(accent) {
    const info = [
      { title: 'Cristal frontal', sub: 'Cambios de visor y cristal', short: 'Cristal frontal' },
      { title: 'Display', sub: 'Cambio de pantalla y táctil', short: 'Display' },
      { title: 'Marco y blindajes', sub: 'Blindajes y estructura interna', short: 'Marco y blindajes' },
      { title: 'Batería', sub: 'Cambio de batería y conectores', short: 'Batería' },
      { title: 'Placa lógica', sub: 'Microelectrónica a nivel componente', short: 'Placa lógica' },
      { title: 'Tapa trasera y cámaras', sub: 'Cámaras, tapa y puertos', short: 'Tapa y cámaras' },
    ];
    const hl = this.state.hl,
      ph = hl >= 0 || this.state.phoneHover ? 2 : this.state.phase;
    const gap = [5, 34, 62][ph];
    const out = {};
    info.forEach((x, i) => {
      const d = 2.5 - i,
        on = hl === i;
      out['L' + i] = {
        ...x,
        tf: 'translateZ(' + d * gap + 'px) translateX(' + d * gap * 0.4 + 'px)',
        color: on ? accent : 'rgba(190,210,235,.3)',
        bg: 'transparent',
        glow: on ? 'drop-shadow(0 0 10px rgba(255,122,26,.7))' : 'none',
        lblBorder: on ? accent : 'rgba(190,210,235,.3)',
        enter: () => this.setState({ hl: i }),
      };
    });
    const st = this.state;
    out.floatAnim = st.manual ? 'none' : 'htFloat 7s ease-in-out infinite';
    out.phoneRot = st.manual ? 'rotateX(' + st.rx.toFixed(1) + 'deg) rotateY(' + st.ry.toFixed(1) + 'deg)' : 'none';
    out.dragCursor = st.dragging ? 'grabbing' : 'grab';
    out.dragStart = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const rx = st.manual ? st.rx : 12,
        ry = st.manual ? st.ry : -34;
      this.drag = { x: e.clientX, y: e.clientY, rx, ry };
      this.setState({ manual: true, dragging: true, rx, ry });
    };
    out.dragReset = () => {
      this.drag = null;
      this.setState({ manual: false, dragging: false, rx: 12, ry: -34 });
    };
    return {
      ...out,
      hlLeave: () => this.setState({ hl: -1 }),
      labelsOp: this.state.phoneHover ? '1' : '0',
      phoneEnter: () => this.setState({ phoneHover: true }),
      phoneLeave: () => this.setState({ phoneHover: false, hl: -1 }),
      hlOn: hl >= 0,
      hlTitle: hl >= 0 ? info[hl].title : '',
      hlSub: hl >= 0 ? info[hl].sub : '',
      heroTextOp: '1',
      heroTextBlur: '0px',
      heroTextY: '0px',
      phoneShift: 'none',
      phoneSpread: this.state.phoneOpen ? '1' : '0',
      phoneOpenAria: this.state.phoneOpen ? 'true' : 'false',
      phoneBtn: this.state.phoneOpen ? 'Armar celular' : 'Ver por dentro',
      phoneToggle: () => this.setState({ phoneOpen: !this.state.phoneOpen }),
      phoneBlur: '0px',
      phoneOp: '1',
    };
  }
  quoteVals(accent) {
    const st = this.state,
      step = st.qStep;
    const devices = [
      {
        label: 'Celular',
        icon: 'M7 2h10v20H7zM7 5h10M7 19h10M10 10h4v4h-4zM12 14v2M11.2 16.8a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0',
      },
      {
        label: 'Computador',
        icon: 'M2 4h20v12H2zM8 20h8M12 16v4M6 12l3-3h3l2-2h3M17.2 7a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0',
      },
      {
        label: 'Impresora',
        icon: 'M6 9V3h12v6M6 18H3v-9h18v9h-3M6 14h12v7H6zM9 17h6M16 11.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
      },
      {
        label: 'Cámara',
        icon: 'M3 6h13l3 3v3H6zM8 12v4H4M19 8l3-1v5l-3-1M9.6 9a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0',
      },
      { label: 'Tablet', icon: 'M4 3h16v18H4zM4 6h16M4 18h16M10 10h4v4h-4z' },
      { label: 'Otro', icon: 'M12 2l8.7 5v10L12 22l-8.7-5V7zM12 8v8M8 12h8' },
    ];
    // Configuración por equipo: fallas con precio central (COP, EJEMPLO), categorías y detección por modelo.
    // Catálogo de EJEMPLO: marca → modelos con su gama (0 baja, 1 media, 2 alta). En la web real vendrá de la base de datos.
    const CFG = [
      {
        issues: [
          ['Pantalla rota', 280000],
          ['No carga', 90000],
          ['Batería', 140000],
          ['Se mojó', 150000],
          ['No enciende', 160000],
          ['Puerto de carga', 90000],
          ['Cuentas / software', 80000],
          ['Otro', null],
        ],
        tiers: [
          ['Gama baja', 0.65],
          ['Gama media', 1],
          ['Gama alta', 1.7],
        ],
        cat: {
          Samsung: [
            ['Galaxy A05', 0],
            ['Galaxy A15', 0],
            ['Galaxy A25', 1],
            ['Galaxy A35', 1],
            ['Galaxy A55', 1],
            ['Galaxy S23', 2],
            ['Galaxy S24', 2],
            ['Galaxy S25 Ultra', 2],
            ['Galaxy S26', 2],
            ['Galaxy Z Flip6', 2],
          ],
          Apple: [
            ['iPhone XR', 1],
            ['iPhone 11', 2],
            ['iPhone 12', 2],
            ['iPhone 13', 2],
            ['iPhone 14', 2],
            ['iPhone 15', 2],
            ['iPhone 15 Pro Max', 2],
            ['iPhone 16', 2],
          ],
          Xiaomi: [
            ['Redmi A3', 0],
            ['Redmi 13C', 0],
            ['Redmi Note 13', 1],
            ['Redmi Note 14', 1],
            ['Poco X6', 1],
            ['Xiaomi 14', 2],
          ],
          Motorola: [
            ['Moto E13', 0],
            ['Moto G24', 0],
            ['Moto G54', 1],
            ['Moto G84', 1],
            ['Edge 50', 2],
          ],
          Huawei: [
            ['Y9', 0],
            ['Nova 12', 1],
            ['P60', 2],
          ],
          Oppo: [
            ['A18', 0],
            ['A79', 1],
            ['Reno 11', 1],
            ['Find X7', 2],
          ],
          Vivo: [
            ['Y17s', 0],
            ['V30', 1],
            ['X100', 2],
          ],
          Realme: [
            ['C55', 0],
            ['11 Pro', 1],
            ['GT 6', 2],
          ],
          Honor: [
            ['X6b', 0],
            ['X8b', 1],
            ['Magic 6', 2],
          ],
          Tecno: [
            ['Spark 20', 0],
            ['Camon 30', 1],
          ],
          Infinix: [
            ['Hot 40', 0],
            ['Note 40', 1],
          ],
          ZTE: [
            ['Blade A54', 0],
            ['Blade V50', 1],
          ],
          Google: [
            ['Pixel 7a', 1],
            ['Pixel 8', 2],
            ['Pixel 9 Pro', 2],
          ],
          Nokia: [
            ['C32', 0],
            ['G42', 1],
          ],
        },
      },
      {
        issues: [
          ['Pantalla rota', 420000],
          ['No enciende', 220000],
          ['Lento / virus', 90000],
          ['Teclado', 180000],
          ['Batería', 230000],
          ['Se calienta / limpieza', 110000],
          ['Formateo / Windows', 100000],
          ['Se mojó', 250000],
          ['Otro', null],
        ],
        tiers: [
          ['Básico', 0.75],
          ['Intermedio', 1],
          ['Alto / gamer', 1.6],
        ],
        cat: {
          HP: [
            ['240 G8 / G9', 0],
            ['Pavilion 15', 1],
            ['Victus', 1],
            ['Omen', 2],
          ],
          Lenovo: [
            ['IdeaPad 1', 0],
            ['IdeaPad 3', 0],
            ['IdeaPad 5', 1],
            ['ThinkPad E14', 1],
            ['Legion 5', 2],
          ],
          Asus: [
            ['Vivobook 15', 1],
            ['TUF Gaming', 2],
            ['Zenbook', 2],
            ['ROG', 2],
          ],
          Acer: [
            ['Aspire 3', 0],
            ['Aspire 5', 1],
            ['Nitro 5', 1],
          ],
          Dell: [
            ['Inspiron 3520', 0],
            ['Inspiron 15 5000', 1],
            ['XPS', 2],
          ],
          Apple: [
            ['MacBook Air', 2],
            ['MacBook Pro', 2],
          ],
        },
      },
      {
        issues: [
          ['No imprime', 90000],
          ['Atasco de papel', 70000],
          ['Manchas / mala calidad', 80000],
          ['Sistema de tinta', 90000],
          ['Cabezal', 160000],
          ['Error / luces parpadean', 90000],
          ['No conecta Wi-Fi', 60000],
          ['Otro', null],
        ],
        tiers: [
          ['Tinta hogar', 0.85],
          ['Láser', 1.15],
          ['Oficina / multifuncional', 1.5],
        ],
        cat: {
          Epson: [
            ['L3210', 0],
            ['L3250', 0],
            ['L4260', 0],
            ['L6270', 2],
            ['WorkForce', 2],
          ],
          HP: [
            ['Ink Tank 415', 0],
            ['Smart Tank 580', 0],
            ['LaserJet M111', 1],
            ['LaserJet MFP M141', 1],
            ['OfficeJet Pro', 2],
          ],
          Canon: [
            ['Pixma G2160', 0],
            ['Pixma G3110', 0],
          ],
          Brother: [
            ['HL-1212W', 1],
            ['DCP-L2540', 1],
            ['MFC-L2750', 2],
          ],
        },
      },
      {
        issues: [
          ['Sin imagen', 90000],
          ['Visión nocturna falla', 80000],
          ['Se desconecta del Wi-Fi', 70000],
          ['Instalación nueva (por cámara)', 120000],
          ['DVR / NVR', 150000],
          ['Cableado', 100000],
          ['Ver desde el celular', 60000],
          ['Otro', null],
        ],
        tiers: [
          ['Wi-Fi hogar', 0.85],
          ['Analógica con DVR', 1],
          ['IP profesional', 1.4],
        ],
        cat: {
          Ezviz: [
            ['C6N', 0],
            ['C3TN', 0],
          ],
          Imou: [
            ['Ranger 2', 0],
            ['Cruiser', 0],
          ],
          'TP-Link': [['Tapo C200', 0]],
          Hikvision: [
            ['Turbo HD con DVR', 1],
            ['IP con NVR', 2],
          ],
          Dahua: [
            ['HDCVI con DVR', 1],
            ['IP con NVR', 2],
          ],
        },
      },
      {
        issues: [
          ['Pantalla rota', 320000],
          ['No carga', 100000],
          ['Batería', 180000],
          ['Se mojó', 170000],
          ['No enciende', 170000],
          ['Puerto de carga', 100000],
          ['Cuentas / software', 80000],
          ['Otro', null],
        ],
        tiers: [
          ['Gama baja', 0.7],
          ['Gama media', 1],
          ['Gama alta', 1.7],
        ],
        cat: {
          Apple: [
            ['iPad 9 / 10', 1],
            ['iPad Air', 2],
            ['iPad Pro', 2],
          ],
          Samsung: [
            ['Galaxy Tab A7 Lite', 0],
            ['Galaxy Tab A9', 1],
            ['Galaxy Tab S9', 2],
          ],
          Lenovo: [
            ['Tab M10', 0],
            ['Tab P11', 1],
          ],
          Xiaomi: [
            ['Redmi Pad SE', 1],
            ['Xiaomi Pad 6', 2],
          ],
        },
      },
      { issues: [['Revisión y diagnóstico', null]], tiers: [], cat: {} },
    ];
    const cfg = CFG[Math.max(0, st.qDevice)];
    const issues = cfg.issues.map((x) => x[0]);
    const contacts = ['WhatsApp', 'Llamada', 'Correo'];
    const pill = (on) => ({
      bg: on ? accent : 'transparent',
      border: on ? '1px solid ' + accent : '1px solid rgba(150,170,200,.35)',
      fg: on ? '#14100c' : '#F4F6FA',
    });
    const stepInfo = [
      { t: 'Tu equipo', d: 'Celular, computador, cámara…' },
      { t: 'La falla', d: 'Cuéntanos qué le pasa' },
      { t: 'Tu estimado', d: 'Precio de referencia al instante' },
    ];
    return {
      qSteps: stepInfo.map((x, i) => {
        const n = i + 1,
          cur = n === Math.min(step, 3),
          done = n < step;
        return {
          ...x,
          n: done ? '✓' : String(n),
          mt: i === 0 ? '0' : '-14px',
          bg: cur ? '#F4F6FA' : ['#1d2a3a', '#243347', '#2c3d54'][i],
          fg: cur ? '#0B1220' : '#F4F6FA',
          nub: cur ? accent : 'rgba(201,212,226,.45)',
          numBg: cur || done ? accent : 'rgba(201,212,226,.15)',
          numFg: cur || done ? '#14100c' : '#F4F6FA',
          bar: n <= step ? accent : 'rgba(150,170,200,.2)',
        };
      }),
      qIs1: step === 1,
      qIs2: step === 2,
      qIs3: step === 3,
      qShowNav: true,
      qNextVis: step < 3 ? 'visible' : 'hidden',
      qDevices: devices.map((d, i) => {
        const on = st.qDevice === i;
        return {
          ...d,
          on,
          bg: on ? 'rgba(255,122,26,.12)' : '#0B1220',
          border: on ? '1px solid ' + accent : '1px solid rgba(150,170,200,.2)',
          stroke: on ? accent : '#9fb0c3',
          pick: () =>
            this.setState(st.qDevice === i ? {} : { qDevice: i, qIssues: [], qBrand: -1, qModelIdx: -1, qSearch: '' }),
        };
      }),
      qIssues: issues.map((label, i) => {
        const on = st.qIssues.includes(i);
        return {
          label,
          on,
          ...pill(on),
          toggle: () => this.setState({ qIssues: on ? st.qIssues.filter((k) => k !== i) : st.qIssues.concat(i) }),
        };
      }),
      qContacts: contacts.map((label, i) => {
        const on = st.qContact === i;
        return { label, on, ...pill(on), pick: () => this.setState({ qContact: i }) };
      }),
      qContactLabel: contacts[st.qContact],
      qDeviceLabel: st.qDevice < 0 ? 'Sin elegir' : devices[st.qDevice].label,
      qIssueLabel: st.qIssues.length ? st.qIssues.map((k) => issues[k]).join(', ') : 'Sin elegir',
      qBackVis: step > 1 ? 'visible' : 'hidden',
      qNextLabel: step === 2 ? 'Ver mi estimado →' : 'Siguiente →',
      qBack: () => this.setState({ qStep: Math.max(1, step - 1) }),
      qNext: () => {
        if (step === 1 && (st.qDevice < 0 || st.qDevice === 5 || st.qModelIdx < 0)) return;
        if (step === 2 && st.qIssues.some((k) => issues[k] === 'Otro')) return;
        if (step === 2 && !st.qIssues.length) return;
        this.setState({ qStep: Math.min(3, step + 1), qCodeN: st.qCodeN || 1000 + Math.floor(Math.random() * 9000) });
      },
      qRestart: () => this.setState({ qStep: 1, qDevice: -1, qIssues: [], qContact: 0, qBrand: -1, qModelIdx: -1 }),
      ...(() => {
        // Base de precios de EJEMPLO (COP). Reemplazar por la tabla real de HomeTecno.
        const BASE = cfg.issues.map((x) => x[1]);
        const TIERS = cfg.tiers.map(([label, k]) => ({ label, k }));
        const brands = Object.keys(cfg.cat),
          brand = st.qBrand >= 0 && st.qBrand < brands.length ? brands[st.qBrand] : null;
        const models = brand ? cfg.cat[brand] : [],
          pickedM = st.qModelIdx >= 0 && st.qModelIdx < models.length ? models[st.qModelIdx] : null;
        const auto = pickedM ? pickedM[1] : null;
        const m = pickedM ? brand + ' ' + pickedM[0] : '';
        const tier = auto != null ? auto : 1,
          r10 = (v) => Math.round(v / 5000) * 5000;
        const fmt = (v) => '$' + v.toLocaleString('es-CO');
        let lo = 0,
          hi = 0,
          open = false;
        const lines = st.qIssues.map((k) => {
          const b = BASE[k];
          if (!b || !TIERS.length) {
            open = true;
            return { label: issues[k], price: 'Por diagnóstico' };
          }
          const mid = b * TIERS[tier].k,
            a = r10(mid * 0.92),
            z = r10(mid * 1.08);
          lo += a;
          hi += z;
          return { label: issues[k], price: fmt(a) + ' – ' + fmt(z) };
        });
        const total =
          st.qDevice < 0 || !st.qIssues.length
            ? '—'
            : hi
              ? fmt(lo) + ' – ' + fmt(hi) + (open ? ' + diagnóstico' : '')
              : 'Por diagnóstico';
        const code = 'HT-' + (st.qCodeN || '0000');
        const dev = st.qDevice < 0 ? '' : devices[st.qDevice].label;
        const summary =
          code +
          ' · ' +
          dev +
          (m ? ' ' + m : '') +
          (TIERS.length ? ' (' + TIERS[tier].label.toLowerCase() + ')' : '') +
          ' · ' +
          st.qIssues.map((k) => issues[k]).join(', ') +
          ' · estimado ' +
          total;
        return {
          ...(() => {
            const q = (st.qSearch || '').toLowerCase().trim(),
              toks = q.split(/\s+/).filter(Boolean);
            const res = [];
            if (toks.length)
              brands.forEach((b, bi) =>
                cfg.cat[b].forEach(([mn], mi) => {
                  const full = (b + ' ' + mn).toLowerCase();
                  if (toks.every((t) => full.includes(t)))
                    res.push({
                      label: b + ' ' + mn,
                      ...pill(false),
                      pick: () => this.setState({ qBrand: bi, qModelIdx: mi, qSearch: '' }),
                    });
                }),
              );
            return {
              qSearching: toks.length > 0,
              qNotSearching: !toks.length,
              qResults: res.slice(0, 14),
              qNoResults: toks.length > 0 && !res.length,
              qSearchVal: st.qSearch || '',
              qSearchIn: (e) =>
                this.setState({ qSearch: e && e.target ? e.target.value : '', qBrand: -1, qModelIdx: -1 }),
              qSearchPh:
                'Busca tu marca o modelo, ej: ' +
                ['xiaomi note 13', 'lenovo ideapad', 'epson l3250', 'hikvision', 'ipad air', ''][
                  Math.max(0, st.qDevice)
                ],
            };
          })(),
          qHasCat: brands.length > 0,
          qShowModels: !!brand && !(st.qSearch || '').trim(),
          qBrands: brands
            .slice(0, 6)
            .map((label, i) => ({
              label,
              ...pill(st.qBrand === i),
              on: st.qBrand === i ? 'true' : 'false',
              pick: () => this.setState({ qBrand: i, qModelIdx: -1 }),
            }))
            .concat([
              {
                label: 'Otra marca',
                ...pill(st.qBrand === -2),
                on: st.qBrand === -2 ? 'true' : 'false',
                pick: () => this.setState({ qBrand: -2, qModelIdx: -1 }),
              },
            ]),
          qModels: models.map(([label], i) => ({
            label,
            ...pill(st.qModelIdx === i),
            on: st.qModelIdx === i ? 'true' : 'false',
            pick: () => this.setState({ qModelIdx: i }),
          })),
          qNoModel: () => this.setState({ qModelIdx: -2 }),
          qNoModelOn: st.qModelIdx === -2 ? 'true' : 'false',
          // Aviso "Modelo · gama" en el paso 1 de Cotizar: solo cuando hay un modelo del catálogo elegido
          qAuto: !!pickedM,
          qPickedLabel: m,
          ...(() => {
            const otherIssue = st.qIssues.some((k) => (cfg.issues[k] || [])[0] === 'Otro');
            const why =
              st.qDevice === 5
                ? 'Para este tipo de equipo cotizamos directamente por WhatsApp. Envíanos fotos y cuéntanos qué le pasa.'
                : step === 1 &&
                    (st.qSearch || '').trim() &&
                    !brands.some((b) =>
                      cfg.cat[b].some(([mn]) =>
                        (st.qSearch || '')
                          .toLowerCase()
                          .trim()
                          .split(/\s+/)
                          .every((t) => (b + ' ' + mn).toLowerCase().includes(t)),
                      ),
                    )
                  ? 'Si tu marca o modelo no aparece, cotízalo por WhatsApp: cuéntanos cuál es y envíanos una foto.'
                  : step === 1 && (st.qBrand === -2 || st.qModelIdx === -2)
                    ? 'No tenemos ese ' +
                      (st.qBrand === -2 ? 'fabricante' : 'modelo') +
                      ' en la lista todavía. Cotízalo por WhatsApp: cuéntanos la marca y el modelo y envíanos una foto.'
                    : step === 2 && otherIssue
                      ? 'Para fallas que no están en la lista cotizamos por WhatsApp. Cuéntanos qué le pasa y envíanos fotos.'
                      : '';
            const blockNext = st.qDevice === 5 || (step === 1 && !pickedM) || (step === 2 && otherIssue);
            const txt =
              'Hola HomeTecno, quiero cotizar: ' +
              (st.qDevice >= 0 ? devices[st.qDevice].label : 'un equipo') +
              (m ? ' ' + m : '') +
              (st.qIssues.length ? ' · ' + st.qIssues.map((k) => issues[k]).join(', ') : '') +
              '. Les envío fotos.';
            return {
              qToWa: !!why,
              qWaWhy: why,
              waRoute: 'https://wa.me/57XXXXXXXXXX?text=' + encodeURIComponent(txt),
              qNextVis: step < 3 && !blockNext ? 'visible' : 'hidden',
            };
          })(),
          qTierLabel: !TIERS.length ? 'Por WhatsApp' : !pickedM ? '—' : TIERS[tier].label,
          qLines: lines,
          qTotal: total,
          qCode: code,
          waEstimate:
            'https://wa.me/57XXXXXXXXXX?text=' +
            encodeURIComponent(
              'Hola HomeTecno, quiero confirmar mi cotización ' + summary + '. ¿Cuándo pueden recoger el equipo?',
            ),
          qPickup: (e) =>
            this.setState({
              bk: true,
              bkStep: 1,
              bkMode: 0,
              bkQuote: summary,
              bkDevice: [0, 1, 2, 3, 0, 5][Math.max(0, st.qDevice)],
              cBk: false,
              cBkWarn: false,
              ...this.clickY(e),
            }),
        };
      })(),
    };
  }
  renderVals() {
    const open = this.state.open;
    const accent = this.props.accent ?? '#FF7A1A';
    const faqs = [
      {
        q: '¿Cuánto tiempo demora la reparación?',
        a: 'Depende del equipo y del daño. Te damos un tiempo estimado al hacer el diagnóstico: [TIEMPO ESTIMADO].',
      },
      {
        q: '¿Ofrecen garantía en el servicio?',
        a: 'Sí, todas las reparaciones tienen garantía de [DÍAS DE GARANTÍA].',
      },
      { q: '¿Qué marcas reparan?', a: '[MARCAS QUE REPARAN: Samsung, Apple, HP, Epson…]' },
    ].map((f, i) => {
      const o = open === i;
      return {
        ...f,
        open: o,
        sign: o ? '−' : '+',
        mt: i === 0 ? '0' : '-14px',
        bg: o ? '#F4F6FA' : ['#1d2a3a', '#243347', '#2c3d54'][i],
        fg: o ? '#0B1220' : '#F4F6FA',
        nub: o ? accent : 'rgba(201,212,226,.45)',
        toggle: () => this.setState({ open: o ? -1 : i }),
      };
    });
    const view = this.state.view;
    const so = this.state.svcOpen;
    const svcFaqs = [
      { q: '¿Cuánto tiempo tarda una reparación?', a: '[TIEMPO ESTIMADO SEGÚN EL TIPO DE REPARACIÓN]' },
      { q: '¿Los repuestos tienen garantía?', a: '[CONDICIONES Y DÍAS DE GARANTÍA]' },
      {
        q: '¿Cómo funciona el domicilio?',
        a: 'Cotizas en la web, agendas la recogida, revisamos tu equipo en el laboratorio, te confirmamos el precio final y te lo devolvemos reparado. Costo del domicilio: [VALOR].',
      },
      { q: '¿Qué marcas y modelos reparan?', a: '[MARCAS Y MODELOS]' },
    ].map((f, i) => {
      const o = so === i;
      return {
        ...f,
        open: o,
        sign: o ? '−' : '+',
        mt: i === 0 ? '0' : '-14px',
        bg: o ? '#F4F6FA' : ['#1d2a3a', '#243347', '#2c3d54', '#34465e'][i],
        fg: o ? '#0B1220' : '#F4F6FA',
        nub: o ? accent : 'rgba(201,212,226,.45)',
        toggle: () => this.setState({ svcOpen: o ? -1 : i }),
      };
    });
    const scrollTo = (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (id === 'top') {
        let n = el.parentElement;
        while (n) {
          if (n.scrollTop > 0) n.scrollTop = 0;
          n = n.parentElement;
        }
        if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
        window.scrollTo(0, 0);
        return;
      }
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const go = (v, id) => (e) => {
      if (e && e.preventDefault) e.preventDefault();
      this.setState({ view: v, navOpen: false }, () => scrollTo(id));
    };
    const goHome = go('inicio', 'top'),
      goServices = go('servicios', 'top'),
      goMicro = go('micro', 'top'),
      goQuote = go('cotizar', 'top');
    const navItems = [
      {
        label: 'Inicio',
        href: '#top',
        go: goHome,
        page: 'inicio',
        icon: 'M3 11 12 3l9 8v10H3zM12 21v-6M12 15l-3-3M12 15l3-3M7.8 12a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0M13.8 12a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0',
      },
      {
        label: 'Servicios',
        href: '#top',
        go: goServices,
        page: 'servicios',
        icon: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M8 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M16 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
      },
      {
        label: 'Microelectrónica',
        href: '#top',
        go: goMicro,
        page: 'micro',
        icon: 'M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
      },
      { label: 'Cotizar', href: '#top', go: goQuote, page: 'cotizar', icon: 'M3 4h18v16H3zM7 9l3 3-3 3M12 15h5' },
    ];
    return {
      accent,
      faqs,
      nav: navItems.map((n) => ({
        ...n,
        bg: n.page === view ? '#F4F6FA' : 'transparent',
        color: n.page === view ? '#0B1220' : '#c9d4e2',
      })),
      svcFaqs,
      ...this.quoteVals(accent),
      ...this.phoneVals(accent),
      ...this.devVals(goQuote),
      ...this.bookVals(accent, goQuote),
      mY: this.state.mY,
      mH: this.state.mH,
      microChips: [
        {
          label: 'Sensores de huella',
          icon: 'M12 11v4M8 9a4 4 0 0 1 8 0v5M5 11a7 7 0 0 1 14 0v3M10 17v-4M3 21h4l2-2M21 21h-4l-2-2',
        },
        { label: 'Circuitos de sonido', icon: 'M2 12h3l2-5 3 10 3-12 3 9 2-2h4' },
        {
          label: 'Controladores táctiles',
          icon: 'M3 3h18v18H3zM10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M12 6v2M12 16v2M6 12h2M16 12h2',
        },
        { label: 'Micrófonos SMD', icon: 'M9 3h6v10H9zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8M9 7h6' },
      ],
      boardSvcs: [
        {
          t: 'Reballing de CPU y Memoria',
          d: 'Extracción, limpieza y resoldadura de circuitos integrados con aleación certificada.',
          color: accent,
          icon: 'M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
        },
        {
          t: 'Reconstrucción de Pistas Rotas',
          d: 'Reparación de caminos de cobre de micras bajo microscopio trinocular.',
          color: '#1F5FA8',
          icon: 'M3 7h6l3 3h9M3 17h4l3-3h5l3 3h3M10.6 10a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0M13.6 14a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0',
        },
        {
          t: 'Desulfatación y Equipos Mojados',
          d: 'Tratamiento químico especializado y descontaminación por corrosión extrema.',
          color: '#1F5FA8',
          icon: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11zM12 11v4l2 2',
        },
      ],
      cons: [
        { t: 'Costo elevado (hasta [XX]% del valor del equipo)' },
        { t: 'Pérdida total de datos y fotos' },
        { t: 'Dependencia de stock de fábrica' },
        { t: 'Genera mayor residuo electrónico' },
      ],
      pros: [
        { t: 'Ahorro de hasta [XX]%' },
        { t: 'Conservación de datos y archivos intactos' },
        { t: 'Garantía directa de [X a X] meses' },
        { t: 'Sostenible y de rápida ejecución' },
      ],
      phases: [
        {
          n: '01',
          t: 'Recepción ESD',
          d: 'Protocolo de descarga electrostática y registro inicial.',
          dot: '#1F5FA8',
          icon: 'M12 2l8.7 5v10L12 22l-8.7-5V7zM13 6l-4 7h3l-1 5 4-7h-3z',
        },
        {
          n: '02',
          t: 'Microscopía y Térmica',
          d: 'Detección térmica de cortos y fallas lógicas.',
          dot: '#1F5FA8',
          icon: 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18',
        },
        {
          n: '03',
          t: 'Microsoldadura',
          d: 'Intervención quirúrgica bajo microscopio HD.',
          dot: '#1F5FA8',
          icon: 'M3 21l6-6M9 15l3 3 8-8-3-3zM17 4l3 3',
        },
        {
          n: '04',
          t: 'Control de Calidad',
          d: 'Pruebas de consumo, radiofrecuencia y funcionalidad.',
          dot: accent,
          icon: 'M3 4h18v14H3zM3 12h4l2-4 3 8 2-4h7M8 21h8',
        },
      ],
      stats: [
        {
          t: '[+5.000]',
          d: 'Reparaciones exitosas',
          size: '22px',
          titleColor: accent,
          color: accent,
          radius: '26px 10px 10px 26px',
          icon: 'M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
        },
        {
          t: 'Garantía',
          d: 'Certificada',
          size: '15px',
          titleColor: '#F4F6FA',
          color: '#1F5FA8',
          radius: '10px',
          icon: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM8 12h3l2-2h3M12 15v3M15.2 10a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0',
        },
        {
          t: 'Diagnóstico',
          d: 'Especializado',
          size: '15px',
          titleColor: '#F4F6FA',
          color: '#1F5FA8',
          radius: '10px',
          icon: 'M3 4h18v14H3zM3 12h4l2-4 3 8 2-4h7M8 21h8',
        },
        {
          t: 'Repuestos',
          d: 'Originales',
          size: '15px',
          titleColor: '#F4F6FA',
          color: accent,
          radius: '10px 26px 26px 10px',
          icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
        },
      ],
      process: [
        {
          t: '1. Diagnóstico técnico',
          d: 'Evaluación profunda con microscopio y multímetro sin costo inicial.',
          icon: 'M3 4h18v12H3zM8 20h8M12 16v4M3 10h4l2-3 3 6 2-3h7',
        },
        {
          t: '2. Cotización transparente',
          d: 'Presupuesto exacto, sin sorpresas ni costos ocultos.',
          icon: 'M6 2h9l4 4v16H6zM9 10h4l2 2h1M9 14h7M9 18h4M15 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
        },
        {
          t: '3. Reparación en laboratorio',
          d: 'Intervención experta con tecnología de punta y protección ESD.',
          icon: 'M3 21l6-6M9 15l3 3 8-8-3-3zM17 4l3 3',
        },
        {
          t: '4. Entrega con garantía',
          d: 'Pruebas de control de calidad y respaldo certificado.',
          icon: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM8 12h3l2-2h3M12 15v3M15.2 10a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0',
        },
      ],
      reviews: [
        { name: '[Nombre del cliente]', text: '[Testimonio real de un cliente sobre microelectrónica]' },
        { name: '[Nombre del cliente]', text: '[Testimonio real de un cliente sobre cambio de visor o pantalla]' },
        { name: '[Nombre del cliente]', text: '[Testimonio real de un cliente sobre diagnóstico o repuestos]' },
      ],
      ...(() => {
        const WA = '57XXXXXXXXXX';
        /* [NÚMERO DE WHATSAPP con 57 y sin espacios] */ const w = (t) =>
          'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
        return {
          waGeneral: w('Hola HomeTecno, quiero información sobre sus servicios a domicilio.'),
          waFaq: w('Hola HomeTecno, tengo una pregunta: '),
          waQuote: w('Hola HomeTecno, quiero cotizar la reparación de mi equipo.'),
          waPhotos: w('Hola HomeTecno, les envío fotos del daño de mi equipo para cotizar.'),
          waFloat: w('Hola HomeTecno, necesito ayuda con mi equipo.'),
        };
      })(),
      cHomeToggle: () => this.setState({ cHome: !this.state.cHome, cHomeWarn: false }),
      cBkToggle: () => this.setState({ cBk: !this.state.cBk, cBkWarn: false }),
      cQToggle: () => this.setState({ cQ: !this.state.cQ, cQWarn: false }),
      cHomeWarn: this.state.cHomeWarn,
      cBkWarn: this.state.cBkWarn,
      cQWarn: this.state.cQWarn,
      homeSent: this.state.homeSent,
      homeSend: () => {
        if (!this.state.cHome) return this.setState({ cHomeWarn: true, homeSent: false });
        this.setState({ homeSent: true, cHomeWarn: false });
      },
      privOn: this.state.priv,
      privOpen: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.setState({ priv: true, ...this.clickY(e) });
      },
      privClose: () => this.setState({ priv: false }),
      navOpenAttr: this.state.navOpen ? '1' : '0',
      navOpenAttrB: this.state.navOpen ? 'true' : 'false',
      navLabel: this.state.navOpen ? 'Cerrar menú' : 'Abrir menú',
      navIcon: this.state.navOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16',
      navToggle: () => this.setState({ navOpen: !this.state.navOpen }),
      isHome: view === 'inicio',
      isServices: view === 'servicios',
      isMicro: view === 'micro',
      isQuote: view === 'cotizar',
      goHome,
      goServices,
      goMicro,
      goQuote,
      heroChips: [
        { label: 'Cambios de display', sub: '', icon: 'M6 2h12v20H6zM6 6h12M6 18h12M9 9l6 6M15 9l-3 3' },
        {
          label: 'Cambios de visores',
          sub: '',
          icon: 'M7 2h10v20H7zM10 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M11.4 7a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0M10 18h4',
        },
        { label: 'Puertos de carga', sub: '', icon: 'M4 9h16a3 3 0 0 1 0 6H4a3 3 0 0 1 0-6zM8 12h8M12 3v6M12 15v6' },
        {
          label: 'Micro electrónica',
          sub: '(huella, sonido, táctil, micrófono)',
          icon: 'M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
        },
        {
          label: 'Blindajes',
          sub: '',
          icon: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM8 12h3l2-2h3M12 15v3M15.2 10a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0',
        },
        {
          label: 'Bypass de cuentas',
          sub: '',
          icon: 'M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0v4M12 15v3M11 14.4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
        },
      ],
      chips: [
        {
          label: 'Instalación de cámaras',
          desc: 'Cámaras de seguridad para tu casa o negocio.',
          icon: 'M3 6h13l3 3v3H6zM8 12v4H4M19 8l3-1v5l-3-1M9.6 9a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0',
        },
        {
          label: 'Computadores e impresoras',
          desc: 'Diagnóstico, mantenimiento y reparación.',
          icon: 'M2 4h20v12H2zM8 20h8M12 16v4M6 12l3-3h3l2-2h3M17.2 7a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0',
        },
        {
          label: 'Celulares y displays',
          desc: 'Cambio de pantallas, baterías y más.',
          icon: 'M7 2h10v20H7zM7 5h10M7 19h10M10 10h4v4h-4zM12 14v2M11.2 16.8a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0',
        },
        {
          label: 'Microelectrónica',
          desc: 'Reparación a nivel de placa y componentes.',
          icon: 'M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
        },
        {
          label: 'Puertos y blindajes',
          desc: 'Puertos de carga, conectores y blindajes.',
          icon: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM8 12h3l2-2h3M12 15v3M15.2 10a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0',
        },
        {
          label: 'Bypass de cuentas',
          desc: 'Desbloqueo y configuración de cuentas.',
          icon: 'M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0v4M12 15v3M11 14.4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
        },
      ].map((c, i) => ({ ...c, n: i + 1 })),
      steps: [
        { n: '1', t: 'Cotiza', d: 'Cuéntanos qué le pasa a tu equipo por el formulario o WhatsApp.' },
        { n: '2', t: 'Diagnóstico', d: 'Revisamos el equipo y te confirmamos precio y tiempo.' },
        { n: '3', t: 'Reparación con garantía', d: 'Te entregamos tu equipo funcionando y con garantía.' },
      ],
      perks: [
        {
          label: 'Atención rápida',
          d: 'Agenda hoy y te visitamos en la franja que elijas.',
          radius: '26px 10px 10px 26px',
          icon: 'M12 2l8.7 5v10L12 22l-8.7-5V7zM13 6l-4 7h3l-1 5 4-7h-3z',
        },
        {
          label: 'Servicio con garantía',
          d: 'Cada reparación queda cubierta por [DÍAS] días.',
          radius: '10px',
          icon: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM8 12h3l2-2h3M12 15v3M15.2 10a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0',
        },
        {
          label: 'Precios justos',
          d: 'Te decimos el precio antes de reparar, sin sorpresas.',
          radius: '10px 26px 26px 10px',
          icon: 'M3 12l9-9h9v9l-9 9zM14.5 8a1.5 1.5 0 1 0 3.0 0a1.5 1.5 0 1 0 -3.0 0M8 12l4 4M11 9l4 4',
        },
      ],
    };
  }
}
