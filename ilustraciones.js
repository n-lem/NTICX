// ILUSTRACIONES Y ANIMACIONES SVG DIDÁCTICAS POR CLASE (1 A 38)
// Plataforma NTICx 2026 • EES N° 33 "16 de septiembre" | Docente: Nahuel Lemos
// 100% Offline-First, accesibles, adaptables a modo claro/oscuro y prefers-reduced-motion.

(() => {
  function wrapSvg(title, body) {
    return `<svg class="nticx-svg" viewBox="0 0 640 230" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  const VISUALS = {
    1: {
      titulo: "Enfoque de Doble Vía Pedagógica",
      desc: "Garantía de aprendizaje con o sin conectividad: carpeta desenchufada + laboratorio digital.",
      svg: wrapSvg("Esquema de Doble Vía Pedagógica: Vía A Desenchufada y Vía B Digital", `
        <rect x="20" y="34" width="240" height="162" rx="14" class="svg-panel"/>
        <text x="140" y="68" class="svg-title" text-anchor="middle">VÍA A · DESENCHUFADA</text>
        <text x="140" y="98" class="svg-text" text-anchor="middle">Carpeta · Tarjetas · Roles</text>
        <text x="140" y="122" class="svg-text" text-anchor="middle">100% garantizada sin Internet</text>
        <rect x="65" y="144" width="150" height="32" rx="16" class="svg-pill-ok"/>
        <text x="140" y="165" class="svg-pill-text" text-anchor="middle">Siempre disponible</text>
        <rect x="380" y="34" width="240" height="162" rx="14" class="svg-panel"/>
        <text x="500" y="68" class="svg-title" text-anchor="middle">VÍA B · DIGITAL SITUADA</text>
        <text x="500" y="98" class="svg-text" text-anchor="middle">Netbooks · Celular · Offline</text>
        <text x="500" y="122" class="svg-text" text-anchor="middle">Prácticas interactivas</text>
        <rect x="425" y="144" width="150" height="32" rx="16" class="svg-pill-accent"/>
        <text x="500" y="165" class="svg-pill-text" text-anchor="middle">Expansión de taller</text>
        <line x1="265" y1="115" x2="375" y2="115" class="svg-wire-dash svg-anim-flow"/>
        <circle cx="320" cy="115" r="24" class="svg-node-primary"/>
        <text x="320" y="120" class="svg-node-text-inv" text-anchor="middle">ADI</text>
      `)
    },
    2: {
      titulo: "Evolución: Técnica → TIC → NTIC → NTICx",
      desc: "La 'x' marca el salto hacia la conectividad ubicua, las redes y la colaboración en tiempo real.",
      svg: wrapSvg("Línea evolutiva de Técnica a NTICx", `
        <line x1="70" y1="115" x2="570" y2="115" class="svg-wire-dash svg-anim-flow"/>
        <g transform="translate(80,115)">
          <circle r="34" class="svg-node"/><text y="-2" class="svg-bold" text-anchor="middle">Técnica</text><text y="15" class="svg-small" text-anchor="middle">Manual</text>
        </g>
        <g transform="translate(240,115)">
          <circle r="36" class="svg-node"/><text y="-2" class="svg-bold" text-anchor="middle">TIC</text><text y="15" class="svg-small" text-anchor="middle">Radio / TV</text>
        </g>
        <g transform="translate(400,115)">
          <circle r="38" class="svg-node"/><text y="-2" class="svg-bold" text-anchor="middle">NTIC</text><text y="15" class="svg-small" text-anchor="middle">PC Digital</text>
        </g>
        <g transform="translate(555,115)">
          <circle r="44" class="svg-node-primary svg-anim-pulse"/><text y="-3" class="svg-node-text-inv" text-anchor="middle">NTICx</text><text y="15" class="svg-small-inv" text-anchor="middle">Red + IA</text>
        </g>
        <text x="320" y="34" class="svg-title" text-anchor="middle">Del artefacto aislado a la conectividad permanente (x)</text>
      `)
    },
    3: {
      titulo: "Pirámide: Dato → Información → Conocimiento",
      desc: "El dato aislado adquiere sentido al procesarse y se vuelve conocimiento para defender derechos.",
      svg: wrapSvg("Pirámide de Dato, Información y Conocimiento", `
        <polygon points="320,22 230,86 410,86" class="svg-node-primary"/>
        <text x="320" y="66" class="svg-node-text-inv" text-anchor="middle">CONOCIMIENTO</text>
        <polygon points="222,94 418,94 472,150 168,150" class="svg-panel-accent"/>
        <text x="320" y="128" class="svg-title" text-anchor="middle">INFORMACIÓN (Contexto y sentido)</text>
        <polygon points="160,158 480,158 534,212 106,212" class="svg-panel"/>
        <text x="320" y="191" class="svg-bold" text-anchor="middle">DATOS BRUTOS (1976 · 16/09 · 30.000 · BNDG)</text>
        <line x1="70" y1="190" x2="70" y2="54" class="svg-wire-dash svg-anim-flow"/>
        <polygon points="70,44 63,58 77,58" class="svg-fill-primary"/>
        <text x="54" y="125" class="svg-small" text-anchor="middle" transform="rotate(-90 54 125)">PROCESO</text>
      `)
    },
    4: {
      titulo: "Arquitectura de Von Neumann (Flujo animado)",
      desc: "Ciclo Fetch–Decode–Execute entre Entrada, CPU (UC + ALU), Memoria Principal y Salida.",
      svg: wrapSvg("Diagrama animado de la arquitectura de Von Neumann", `
        <rect x="20" y="45" width="115" height="66" rx="10" class="svg-panel"/>
        <text x="77" y="75" class="svg-bold" text-anchor="middle">ENTRADA</text>
        <text x="77" y="95" class="svg-small" text-anchor="middle">Teclado / Mic</text>

        <rect x="205" y="24" width="230" height="106" rx="12" class="svg-panel-accent"/>
        <text x="320" y="47" class="svg-title" text-anchor="middle">CPU (Procesador)</text>
        <rect x="220" y="60" width="94" height="54" rx="8" class="svg-node-primary"/>
        <text x="267" y="84" class="svg-node-text-inv" text-anchor="middle">UC</text>
        <text x="267" y="101" class="svg-small-inv" text-anchor="middle">Control</text>
        <rect x="326" y="60" width="94" height="54" rx="8" class="svg-node-primary"/>
        <text x="373" y="84" class="svg-node-text-inv" text-anchor="middle">ALU</text>
        <text x="373" y="101" class="svg-small-inv" text-anchor="middle">Cálculo</text>

        <rect x="505" y="45" width="115" height="66" rx="10" class="svg-panel"/>
        <text x="562" y="75" class="svg-bold" text-anchor="middle">SALIDA</text>
        <text x="562" y="95" class="svg-small" text-anchor="middle">Monitor / Audio</text>

        <rect x="205" y="162" width="230" height="50" rx="10" class="svg-panel"/>
        <text x="320" y="185" class="svg-bold" text-anchor="middle">MEMORIA PRINCIPAL</text>
        <text x="320" y="202" class="svg-small" text-anchor="middle">RAM (volátil) · ROM (arranque)</text>

        <line x1="135" y1="78" x2="205" y2="78" class="svg-wire-dash svg-anim-flow"/>
        <line x1="435" y1="78" x2="505" y2="78" class="svg-wire-dash svg-anim-flow"/>
        <line x1="320" y1="130" x2="320" y2="162" class="svg-wire-dash svg-anim-flow"/>
        <text x="358" y="150" class="svg-small">Buses</text>
      `)
    },
    5: {
      titulo: "Escala de Unidades de Almacenamiento (× 1024)",
      desc: "1 Byte = 8 bits; cada salto de unidad multiplica por 1024 la capacidad anterior.",
      svg: wrapSvg("Escala creciente de unidades digitales desde Bit hasta Terabyte", `
        <text x="320" y="30" class="svg-title" text-anchor="middle">Escala digital: cada escalón multiplica por 1024</text>
        <rect x="34" y="156" width="84" height="44" rx="8" class="svg-panel"/><text x="76" y="183" class="svg-bold" text-anchor="middle">Bit / Byte</text>
        <rect x="134" y="134" width="84" height="66" rx="8" class="svg-panel"/><text x="176" y="172" class="svg-bold" text-anchor="middle">KB</text>
        <rect x="234" y="110" width="84" height="90" rx="8" class="svg-panel-accent"/><text x="276" y="160" class="svg-bold" text-anchor="middle">MB</text>
        <rect x="334" y="84" width="84" height="116" rx="8" class="svg-panel-accent"/><text x="376" y="148" class="svg-bold" text-anchor="middle">GB</text>
        <rect x="434" y="56" width="84" height="144" rx="8" class="svg-node-primary"/><text x="476" y="134" class="svg-node-text-inv" text-anchor="middle">TB</text>
        <rect x="534" y="42" width="76" height="158" rx="8" class="svg-node-accent"/><text x="572" y="128" class="svg-node-text-inv" text-anchor="middle">PB</text>
        <text x="76" y="217" class="svg-small" text-anchor="middle">1 letra</text>
        <text x="176" y="217" class="svg-small" text-anchor="middle">Texto</text>
        <text x="276" y="217" class="svg-small" text-anchor="middle">Foto / MP3</text>
        <text x="376" y="217" class="svg-small" text-anchor="middle">Pendrive</text>
        <text x="476" y="217" class="svg-small" text-anchor="middle">Disco SSD</text>
        <text x="572" y="217" class="svg-small" text-anchor="middle">Nube</text>
      `)
    },
    6: {
      titulo: "Tarjetas Binarias (Potencias de 2) — Ejemplo: 22",
      desc: "Prender las tarjetas 16, 4 y 2 forma el código binario 10110 (16 + 4 + 2 = 22).",
      svg: wrapSvg("Tarjetas binarias 16, 8, 4, 2 y 1 representando el número 22", `
        <text x="320" y="30" class="svg-title" text-anchor="middle">Número decimal 22 = 10110 en binario (5 bits)</text>
        <g transform="translate(46,48)">
          <rect width="98" height="122" rx="12" class="svg-node-primary svg-anim-pulse"/>
          <text x="49" y="34" class="svg-small-inv" text-anchor="middle">2^4</text>
          <text x="49" y="76" class="svg-big-inv" text-anchor="middle">16</text>
          <text x="49" y="108" class="svg-node-text-inv" text-anchor="middle">Bit = 1</text>
        </g>
        <g transform="translate(158,48)">
          <rect width="98" height="122" rx="12" class="svg-panel"/>
          <text x="49" y="34" class="svg-small" text-anchor="middle">2^3</text>
          <text x="49" y="76" class="svg-big" text-anchor="middle">8</text>
          <text x="49" y="108" class="svg-small" text-anchor="middle">Bit = 0</text>
        </g>
        <g transform="translate(270,48)">
          <rect width="98" height="122" rx="12" class="svg-node-primary svg-anim-pulse"/>
          <text x="49" y="34" class="svg-small-inv" text-anchor="middle">2^2</text>
          <text x="49" y="76" class="svg-big-inv" text-anchor="middle">4</text>
          <text x="49" y="108" class="svg-node-text-inv" text-anchor="middle">Bit = 1</text>
        </g>
        <g transform="translate(382,48)">
          <rect width="98" height="122" rx="12" class="svg-node-primary svg-anim-pulse"/>
          <text x="49" y="34" class="svg-small-inv" text-anchor="middle">2^1</text>
          <text x="49" y="76" class="svg-big-inv" text-anchor="middle">2</text>
          <text x="49" y="108" class="svg-node-text-inv" text-anchor="middle">Bit = 1</text>
        </g>
        <g transform="translate(494,48)">
          <rect width="98" height="122" rx="12" class="svg-panel"/>
          <text x="49" y="34" class="svg-small" text-anchor="middle">2^0</text>
          <text x="49" y="76" class="svg-big" text-anchor="middle">1</text>
          <text x="49" y="108" class="svg-small" text-anchor="middle">Bit = 0</text>
        </g>
        <text x="320" y="205" class="svg-bold" text-anchor="middle">16 + 0 + 4 + 2 + 0 = 22  |  1 Byte (8 bits) = 1 carácter ASCII</text>
      `)
    },
    7: {
      titulo: "Capas del Sistema y las 4 Libertades del Software Libre",
      desc: "El Sistema Operativo intermedia entre el hardware físico y las aplicaciones del usuario.",
      svg: wrapSvg("Capas de Hardware, Sistema Operativo y las 4 Libertades del Software Libre", `
        <rect x="26" y="30" width="260" height="44" rx="10" class="svg-node-primary"/>
        <text x="156" y="57" class="svg-node-text-inv" text-anchor="middle">APLICACIONES (LibreOffice · Web)</text>
        <rect x="26" y="90" width="260" height="48" rx="10" class="svg-panel-accent"/>
        <text x="156" y="119" class="svg-title" text-anchor="middle">SISTEMA OPERATIVO (Huayra / SO)</text>
        <rect x="26" y="154" width="260" height="44" rx="10" class="svg-panel"/>
        <text x="156" y="181" class="svg-bold" text-anchor="middle">HARDWARE (CPU · RAM · Disco)</text>

        <rect x="320" y="30" width="294" height="168" rx="12" class="svg-panel"/>
        <text x="467" y="56" class="svg-title" text-anchor="middle">4 LIBERTADES (Stallman)</text>
        <text x="340" y="88" class="svg-text">0 · Usar con cualquier propósito</text>
        <text x="340" y="116" class="svg-text">1 · Estudiar y modificar el código</text>
        <text x="340" y="144" class="svg-text">2 · Compartir copias libremente</text>
        <text x="340" y="172" class="svg-text">3 · Publicar mejoras a la comunidad</text>
      `)
    },
    8: {
      titulo: "Medios de Transmisión y Escalas PAN → WAN",
      desc: "Pulsos de luz en fibra óptica, cobre en UTP y ondas de radio en Wi-Fi / 4G.",
      svg: wrapSvg("Comparación de medios guiados y no guiados y alcances PAN, LAN, MAN y WAN", `
        <rect x="24" y="24" width="286" height="84" rx="12" class="svg-panel"/>
        <text x="167" y="48" class="svg-title" text-anchor="middle">FIBRA ÓPTICA (Pulsos de luz)</text>
        <line x1="48" y1="76" x2="286" y2="76" class="svg-wire-dash svg-anim-flow"/>
        <circle cx="80" cy="76" r="6" class="svg-fill-accent svg-anim-pulse"/>

        <rect x="330" y="24" width="286" height="84" rx="12" class="svg-panel"/>
        <text x="473" y="48" class="svg-title" text-anchor="middle">NO GUIADOS (Wi-Fi / 4G / Satélite)</text>
        <path d="M448 86 Q473 62 498 86" fill="none" class="svg-wire-primary svg-anim-pulse"/>
        <path d="M434 78 Q473 46 512 78" fill="none" class="svg-wire-dash svg-anim-flow"/>
        <circle cx="473" cy="92" r="5" class="svg-fill-primary"/>

        <rect x="24" y="128" width="136" height="74" rx="10" class="svg-panel"/><text x="92" y="160" class="svg-bold" text-anchor="middle">PAN</text><text x="92" y="182" class="svg-small" text-anchor="middle">1–10 m (BT)</text>
        <rect x="176" y="128" width="136" height="74" rx="10" class="svg-panel-accent"/><text x="244" y="160" class="svg-bold" text-anchor="middle">LAN</text><text x="244" y="182" class="svg-small" text-anchor="middle">Escuela / Casa</text>
        <rect x="328" y="128" width="136" height="74" rx="10" class="svg-panel-accent"/><text x="396" y="160" class="svg-bold" text-anchor="middle">MAN</text><text x="396" y="182" class="svg-small" text-anchor="middle">José C. Paz</text>
        <rect x="480" y="128" width="136" height="74" rx="10" class="svg-node-primary"/><text x="548" y="160" class="svg-node-text-inv" text-anchor="middle">WAN</text><text x="548" y="182" class="svg-small-inv" text-anchor="middle">Internet global</text>
      `)
    },
    9: {
      titulo: "Topologías de Red: Bus, Anillo, Estrella y Malla",
      desc: "La topología Estrella aísla fallos individuales; la Malla brinda múltiples rutas alternativas.",
      svg: wrapSvg("Cuatro topologías de red: Bus, Anillo, Estrella y Malla", `
        <g transform="translate(16,24)">
          <rect width="142" height="182" rx="10" class="svg-panel"/>
          <text x="71" y="28" class="svg-bold" text-anchor="middle">BUS</text>
          <line x1="20" y1="100" x2="122" y2="100" class="svg-wire-dash svg-anim-flow"/>
          <circle cx="34" cy="70" r="10" class="svg-node"/><line x1="34" y1="80" x2="34" y2="100" class="svg-wire-primary"/>
          <circle cx="71" cy="130" r="10" class="svg-node"/><line x1="71" y1="100" x2="71" y2="120" class="svg-wire-primary"/>
          <circle cx="108" cy="70" r="10" class="svg-node"/><line x1="108" y1="80" x2="108" y2="100" class="svg-wire-primary"/>
          <text x="71" y="166" class="svg-small" text-anchor="middle">1 corte cae todo</text>
        </g>
        <g transform="translate(172,24)">
          <rect width="142" height="182" rx="10" class="svg-panel"/>
          <text x="71" y="28" class="svg-bold" text-anchor="middle">ANILLO</text>
          <circle cx="71" cy="98" r="36" fill="none" class="svg-wire-dash svg-anim-flow"/>
          <circle cx="71" cy="62" r="10" class="svg-node"/><circle cx="107" cy="98" r="10" class="svg-node"/>
          <circle cx="71" cy="134" r="10" class="svg-node"/><circle cx="35" cy="98" r="10" class="svg-node"/>
          <text x="71" y="166" class="svg-small" text-anchor="middle">Flujo circular</text>
        </g>
        <g transform="translate(328,24)">
          <rect width="142" height="182" rx="10" class="svg-panel-accent"/>
          <text x="71" y="28" class="svg-title" text-anchor="middle">ESTRELLA</text>
          <line x1="71" y1="98" x2="38" y2="68" class="svg-wire-primary"/><line x1="71" y1="98" x2="104" y2="68" class="svg-wire-primary"/>
          <line x1="71" y1="98" x2="38" y2="128" class="svg-wire-primary"/><line x1="71" y1="98" x2="104" y2="128" class="svg-wire-primary"/>
          <circle cx="71" cy="98" r="14" class="svg-node-primary svg-anim-pulse"/>
          <circle cx="38" cy="68" r="9" class="svg-node"/><circle cx="104" cy="68" r="9" class="svg-node"/>
          <circle cx="38" cy="128" r="9" class="svg-node"/><circle cx="104" cy="128" r="9" class="svg-node"/>
          <text x="71" y="166" class="svg-small" text-anchor="middle">Switch central</text>
        </g>
        <g transform="translate(484,24)">
          <rect width="142" height="182" rx="10" class="svg-panel"/>
          <text x="71" y="28" class="svg-bold" text-anchor="middle">MALLA</text>
          <line x1="38" y1="68" x2="104" y2="68" class="svg-wire-primary"/><line x1="38" y1="128" x2="104" y2="128" class="svg-wire-primary"/>
          <line x1="38" y1="68" x2="38" y2="128" class="svg-wire-primary"/><line x1="104" y1="68" x2="104" y2="128" class="svg-wire-primary"/>
          <line x1="38" y1="68" x2="104" y2="128" class="svg-wire-dash svg-anim-flow"/><line x1="104" y1="68" x2="38" y2="128" class="svg-wire-dash svg-anim-flow"/>
          <circle cx="38" cy="68" r="9" class="svg-node"/><circle cx="104" cy="68" r="9" class="svg-node"/>
          <circle cx="38" cy="128" r="9" class="svg-node"/><circle cx="104" cy="128" r="9" class="svg-node"/>
          <text x="71" y="166" class="svg-small" text-anchor="middle">Rutas múltiples</text>
        </g>
      `)
    },
    10: {
      titulo: "Cliente-Servidor vs. P2P y la Infraestructura de La Nube",
      desc: "La nube son servidores físicos en centros de datos conectados por fibra óptica submarina.",
      svg: wrapSvg("Comparativa visual entre Cliente-Servidor y Peer-to-Peer", `
        <rect x="20" y="24" width="286" height="182" rx="12" class="svg-panel"/>
        <text x="163" y="50" class="svg-title" text-anchor="middle">CLIENTE – SERVIDOR</text>
        <rect x="118" y="64" width="90" height="42" rx="8" class="svg-node-primary"/>
        <text x="163" y="90" class="svg-node-text-inv" text-anchor="middle">SERVIDOR</text>
        <line x1="163" y1="106" x2="76" y2="156" class="svg-wire-dash svg-anim-flow"/>
        <line x1="163" y1="106" x2="163" y2="156" class="svg-wire-dash svg-anim-flow"/>
        <line x1="163" y1="106" x2="250" y2="156" class="svg-wire-dash svg-anim-flow"/>
        <circle cx="76" cy="168" r="16" class="svg-node"/><text x="76" y="173" class="svg-small" text-anchor="middle">C1</text>
        <circle cx="163" cy="168" r="16" class="svg-node"/><text x="163" y="173" class="svg-small" text-anchor="middle">C2</text>
        <circle cx="250" cy="168" r="16" class="svg-node"/><text x="250" y="173" class="svg-small" text-anchor="middle">C3</text>

        <rect x="334" y="24" width="286" height="182" rx="12" class="svg-panel-accent"/>
        <text x="477" y="50" class="svg-title" text-anchor="middle">RED P2P (Entre Pares)</text>
        <line x1="410" y1="90" x2="544" y2="90" class="svg-wire-dash svg-anim-flow"/>
        <line x1="410" y1="90" x2="477" y2="166" class="svg-wire-dash svg-anim-flow"/>
        <line x1="544" y1="90" x2="477" y2="166" class="svg-wire-dash svg-anim-flow"/>
        <circle cx="410" cy="90" r="22" class="svg-node"/><text x="410" y="95" class="svg-bold" text-anchor="middle">Par 1</text>
        <circle cx="544" cy="90" r="22" class="svg-node"/><text x="544" y="95" class="svg-bold" text-anchor="middle">Par 2</text>
        <circle cx="477" cy="166" r="22" class="svg-node"/><text x="477" y="171" class="svg-bold" text-anchor="middle">Par 3</text>
      `)
    },
    11: {
      titulo: "Conmutación de Paquetes TCP/IP en Movimiento",
      desc: "El mensaje se divide en paquetes numerados que viajan por distintos routers y se reordenan en destino.",
      svg: wrapSvg("Animación de paquetes numerados viajando por routers bajo TCP/IP", `
        <rect x="20" y="76" width="98" height="78" rx="10" class="svg-node-primary"/>
        <text x="69" y="110" class="svg-node-text-inv" text-anchor="middle">EMISOR</text>
        <text x="69" y="130" class="svg-small-inv" text-anchor="middle">192.168.1.5</text>

        <rect x="522" y="76" width="98" height="78" rx="10" class="svg-node-accent"/>
        <text x="571" y="110" class="svg-node-text-inv" text-anchor="middle">RECEPTOR</text>
        <text x="571" y="130" class="svg-small-inv" text-anchor="middle">Reordena TCP</text>

        <path d="M118 98 Q320 26 522 98" fill="none" class="svg-wire-dash svg-anim-flow"/>
        <path d="M118 115 L522 115" fill="none" class="svg-wire-dash svg-anim-flow"/>
        <path d="M118 132 Q320 204 522 132" fill="none" class="svg-wire-dash svg-anim-flow"/>

        <rect x="288" y="42" width="64" height="30" rx="6" class="svg-panel"/><text x="320" y="62" class="svg-bold" text-anchor="middle">Pkt 1/3</text>
        <rect x="288" y="100" width="64" height="30" rx="6" class="svg-panel-accent"/><text x="320" y="120" class="svg-bold" text-anchor="middle">Pkt 2/3</text>
        <rect x="288" y="158" width="64" height="30" rx="6" class="svg-panel"/><text x="320" y="178" class="svg-bold" text-anchor="middle">Pkt 3/3</text>
      `)
    },
    12: {
      titulo: "Mapa Integrador del 1° Trimestre (Módulos 1 y 2)",
      desc: "Conexión entre hardware, binario, software libre y redes digitales para la Evaluación RITE 1.",
      svg: wrapSvg("Mapa conceptual del primer trimestre", `
        <rect x="215" y="18" width="210" height="44" rx="12" class="svg-node-primary"/>
        <text x="320" y="45" class="svg-node-text-inv" text-anchor="middle">1° TRIMESTRE · RITE 1</text>
        <line x1="270" y1="62" x2="160" y2="100" class="svg-wire-primary"/>
        <line x1="370" y1="62" x2="480" y2="100" class="svg-wire-primary"/>
        <rect x="34" y="100" width="252" height="106" rx="12" class="svg-panel"/>
        <text x="160" y="128" class="svg-title" text-anchor="middle">MÓDULO 1 · COMPUTACIÓN</text>
        <text x="160" y="156" class="svg-text" text-anchor="middle">Von Neumann · RAM / ROM</text>
        <text x="160" y="180" class="svg-text" text-anchor="middle">Binario · ASCII · Software Libre</text>
        <rect x="354" y="100" width="252" height="106" rx="12" class="svg-panel-accent"/>
        <text x="480" y="128" class="svg-title" text-anchor="middle">MÓDULO 2 · REDES</text>
        <text x="480" y="156" class="svg-text" text-anchor="middle">PAN–WAN · Fibra · Topologías</text>
        <text x="480" y="180" class="svg-text" text-anchor="middle">Cliente-Servidor · Nube · TCP/IP</text>
      `)
    },
    13: {
      titulo: "Anatomía de una URL y Estructura HTML",
      desc: "Cada parte de la dirección web indica protocolo seguro, dominio institucional y ruta del recurso.",
      svg: wrapSvg("Desglose visual de una dirección URL y etiquetas HTML", `
        <rect x="26" y="34" width="110" height="50" rx="8" class="svg-node-primary"/>
        <text x="81" y="65" class="svg-node-text-inv" text-anchor="middle">https://</text>
        <text x="81" y="104" class="svg-small" text-anchor="middle">Protocolo seguro</text>

        <rect x="148" y="34" width="224" height="50" rx="8" class="svg-panel-accent"/>
        <text x="260" y="65" class="svg-title" text-anchor="middle">www.abc.gob.ar</text>
        <text x="260" y="104" class="svg-small" text-anchor="middle">Dominio (.gob = Estado · .ar = Arg)</text>

        <rect x="384" y="34" width="230" height="50" rx="8" class="svg-panel"/>
        <text x="499" y="65" class="svg-bold" text-anchor="middle">/secundaria/nticx.html</text>
        <text x="499" y="104" class="svg-small" text-anchor="middle">Ruta y documento HTML</text>

        <rect x="60" y="132" width="520" height="72" rx="10" class="svg-panel"/>
        <text x="320" y="160" class="svg-bold" text-anchor="middle">&lt;h1&gt;Título&lt;/h1&gt;   &lt;p&gt;Párrafo&lt;/p&gt;   &lt;a href="..."&gt;Hipervínculo&lt;/a&gt;</text>
        <text x="320" y="186" class="svg-small" text-anchor="middle">HTML estructura el hipertexto que enlaza documentos en la WWW</text>
      `)
    },
    14: {
      titulo: "Diagramas de Venn: Operadores Booleanos",
      desc: "AND busca la intersección exacta; OR suma ambos conjuntos; NOT (-) excluye ruido.",
      svg: wrapSvg("Diagramas de Venn para AND, OR y NOT", `
        <g transform="translate(26,30)">
          <rect width="182" height="172" rx="12" class="svg-panel"/>
          <text x="91" y="28" class="svg-title" text-anchor="middle">A AND B</text>
          <circle cx="72" cy="96" r="36" class="svg-venn"/>
          <circle cx="110" cy="96" r="36" class="svg-venn"/>
          <ellipse cx="91" cy="96" rx="17" ry="30" class="svg-fill-primary"/>
          <text x="91" y="154" class="svg-small" text-anchor="middle">Solo ambos términos</text>
        </g>
        <g transform="translate(229,30)">
          <rect width="182" height="172" rx="12" class="svg-panel"/>
          <text x="91" y="28" class="svg-title" text-anchor="middle">A OR B</text>
          <circle cx="72" cy="96" r="36" class="svg-venn-active"/>
          <circle cx="110" cy="96" r="36" class="svg-venn-active"/>
          <text x="91" y="154" class="svg-small" text-anchor="middle">Cualquiera de los dos</text>
        </g>
        <g transform="translate(432,30)">
          <rect width="182" height="172" rx="12" class="svg-panel"/>
          <text x="91" y="28" class="svg-title" text-anchor="middle">A -B (NOT)</text>
          <circle cx="72" cy="96" r="36" class="svg-venn-active"/>
          <circle cx="110" cy="96" r="36" class="svg-panel"/>
          <text x="91" y="154" class="svg-small" text-anchor="middle">Excluye el término B</text>
        </g>
      `)
    },
    15: {
      titulo: "Evolución de la Web: 1.0 → 2.0 → 3.0 → 4.0",
      desc: "Del lector pasivo al prosumidor social, la web semántica y los algoritmos predictivos con IA.",
      svg: wrapSvg("Cuatro etapas evolutivas de la World Wide Web", `
        <line x1="70" y1="115" x2="570" y2="115" class="svg-wire-dash svg-anim-flow"/>
        <rect x="24" y="48" width="134" height="134" rx="12" class="svg-panel"/>
        <text x="91" y="84" class="svg-title" text-anchor="middle">WEB 1.0</text>
        <text x="91" y="112" class="svg-text" text-anchor="middle">Solo lectura</text>
        <text x="91" y="136" class="svg-small" text-anchor="middle">Estática (90s)</text>

        <rect x="176" y="48" width="134" height="134" rx="12" class="svg-panel-accent"/>
        <text x="243" y="84" class="svg-title" text-anchor="middle">WEB 2.0</text>
        <text x="243" y="112" class="svg-text" text-anchor="middle">Prosumidor</text>
        <text x="243" y="136" class="svg-small" text-anchor="middle">Redes · Wikis</text>

        <rect x="328" y="48" width="134" height="134" rx="12" class="svg-panel"/>
        <text x="395" y="84" class="svg-title" text-anchor="middle">WEB 3.0</text>
        <text x="395" y="112" class="svg-text" text-anchor="middle">Semántica</text>
        <text x="395" y="136" class="svg-small" text-anchor="middle">Metadatos</text>

        <rect x="480" y="48" width="134" height="134" rx="12" class="svg-node-primary"/>
        <text x="547" y="84" class="svg-node-text-inv" text-anchor="middle">WEB 4.0</text>
        <text x="547" y="112" class="svg-small-inv" text-anchor="middle">IA y Ubicua</text>
        <text x="547" y="136" class="svg-small-inv" text-anchor="middle">Predictiva</text>
      `)
    },
    16: {
      titulo: "Inteligencia Colectiva y Wiki con Historial",
      desc: "Múltiples autores construyen un documento común trazando aportes y versiones.",
      svg: wrapSvg("Red de co-autoría y wiki colaborativa con historial de versiones", `
        <circle cx="110" cy="65" r="24" class="svg-node"/><text x="110" y="70" class="svg-bold" text-anchor="middle">A1</text>
        <circle cx="110" cy="165" r="24" class="svg-node"/><text x="110" y="170" class="svg-bold" text-anchor="middle">A2</text>
        <circle cx="530" cy="65" r="24" class="svg-node"/><text x="530" y="70" class="svg-bold" text-anchor="middle">A3</text>
        <circle cx="530" cy="165" r="24" class="svg-node"/><text x="530" y="170" class="svg-bold" text-anchor="middle">A4</text>
        <line x1="134" y1="65" x2="215" y2="105" class="svg-wire-dash svg-anim-flow"/>
        <line x1="134" y1="165" x2="215" y2="125" class="svg-wire-dash svg-anim-flow"/>
        <line x1="506" y1="65" x2="425" y2="105" class="svg-wire-dash svg-anim-flow"/>
        <line x1="506" y1="165" x2="425" y2="125" class="svg-wire-dash svg-anim-flow"/>
        <rect x="215" y="46" width="210" height="138" rx="14" class="svg-panel-accent"/>
        <text x="320" y="78" class="svg-title" text-anchor="middle">DOCUMENTO WIKI</text>
        <text x="320" y="108" class="svg-text" text-anchor="middle">v1.0 · Borrador inicial</text>
        <text x="320" y="132" class="svg-text" text-anchor="middle">v1.1 · Citas y revisión</text>
        <text x="320" y="156" class="svg-small" text-anchor="middle">Historial transparente</text>
      `)
    },
    17: {
      titulo: "Semiótica de Peirce: Índice, Ícono y Símbolo",
      desc: "Tres formas en que una imagen o señal construye significado en la cultura digital.",
      svg: wrapSvg("Clasificación de signos visuales: Índice, Ícono y Símbolo", `
        <rect x="24" y="30" width="184" height="170" rx="12" class="svg-panel"/>
        <text x="116" y="60" class="svg-title" text-anchor="middle">ÍNDICE</text>
        <path d="M100 130 Q116 95 104 78 M124 130 Q140 95 128 78" fill="none" class="svg-wire-dash svg-anim-flow"/>
        <text x="116" y="160" class="svg-text" text-anchor="middle">Causa–efecto real</text>
        <text x="116" y="182" class="svg-small" text-anchor="middle">Ej.: Humo = fuego</text>

        <rect x="228" y="30" width="184" height="170" rx="12" class="svg-panel-accent"/>
        <text x="320" y="60" class="svg-title" text-anchor="middle">ÍCONO</text>
        <circle cx="312" cy="102" r="20" fill="none" class="svg-wire-primary"/>
        <line x1="327" y1="117" x2="344" y2="134" class="svg-wire-primary"/>
        <text x="320" y="160" class="svg-text" text-anchor="middle">Semejanza visual</text>
        <text x="320" y="182" class="svg-small" text-anchor="middle">Ej.: Lupa = buscar</text>

        <rect x="432" y="30" width="184" height="170" rx="12" class="svg-panel"/>
        <text x="524" y="60" class="svg-title" text-anchor="middle">SÍMBOLO</text>
        <text x="524" y="122" class="svg-big" text-anchor="middle">@</text>
        <text x="524" y="160" class="svg-text" text-anchor="middle">Acuerdo cultural</text>
        <text x="524" y="182" class="svg-small" text-anchor="middle">Ej.: Arroba / Bandera</text>
      `)
    },
    18: {
      titulo: "Dos Capas de Lectura: Denotación vs. Connotación",
      desc: "Separar lo que se ve objetivamente de los valores y emociones que sugiere la imagen.",
      svg: wrapSvg("Esquema de Denotación y Connotación en la lectura de imágenes", `
        <rect x="28" y="32" width="268" height="166" rx="12" class="svg-panel"/>
        <text x="162" y="64" class="svg-title" text-anchor="middle">1 · DENOTACIÓN</text>
        <text x="162" y="96" class="svg-text" text-anchor="middle">Lo objetivo y descriptivo</text>
        <text x="162" y="124" class="svg-small" text-anchor="middle">Personas · Objetos · Colores</text>
        <text x="162" y="148" class="svg-small" text-anchor="middle">Iluminación · Encuadre</text>
        <text x="162" y="176" class="svg-bold" text-anchor="middle">«Qué se ve literalmente»</text>

        <rect x="344" y="32" width="268" height="166" rx="12" class="svg-panel-accent"/>
        <text x="478" y="64" class="svg-title" text-anchor="middle">2 · CONNOTACIÓN</text>
        <text x="478" y="96" class="svg-text" text-anchor="middle">Lo implícito e ideológico</text>
        <text x="478" y="124" class="svg-small" text-anchor="middle">Éxito · Estatus · Juventud</text>
        <text x="478" y="148" class="svg-small" text-anchor="middle">Emociones · Epígrafe de anclaje</text>
        <text x="478" y="176" class="svg-bold" text-anchor="middle">«Qué busca hacerte sentir»</text>
        <line x1="296" y1="115" x2="344" y2="115" class="svg-wire-dash svg-anim-flow"/>
      `)
    },
    19: {
      titulo: "Identidad Visual: Los 4 Tipos de Marca",
      desc: "Logotipo (solo texto), Isotipo (solo dibujo), Imagotipo (separables) e Isologo (fundidos).",
      svg: wrapSvg("Cuadro visual de Logotipo, Isotipo, Imagotipo e Isologo", `
        <rect x="16" y="30" width="142" height="170" rx="10" class="svg-panel"/>
        <text x="87" y="58" class="svg-bold" text-anchor="middle">LOGOTIPO</text>
        <text x="87" y="114" class="svg-title" text-anchor="middle">MARCA</text>
        <text x="87" y="166" class="svg-small" text-anchor="middle">Solo tipografía</text>

        <rect x="172" y="30" width="142" height="170" rx="10" class="svg-panel"/>
        <text x="243" y="58" class="svg-bold" text-anchor="middle">ISOTIPO</text>
        <polygon points="243,78 270,126 216,126" class="svg-node-primary"/>
        <text x="243" y="166" class="svg-small" text-anchor="middle">Solo símbolo</text>

        <rect x="328" y="30" width="142" height="170" rx="10" class="svg-panel-accent"/>
        <text x="399" y="58" class="svg-bold" text-anchor="middle">IMAGOTIPO</text>
        <circle cx="399" cy="92" r="16" class="svg-node-primary"/>
        <text x="399" y="132" class="svg-bold" text-anchor="middle">MARCA</text>
        <text x="399" y="166" class="svg-small" text-anchor="middle">Separables</text>

        <rect x="484" y="30" width="142" height="170" rx="10" class="svg-panel"/>
        <text x="555" y="58" class="svg-bold" text-anchor="middle">ISOLOGO</text>
        <ellipse cx="555" cy="108" rx="46" ry="26" class="svg-node-primary"/>
        <text x="555" y="114" class="svg-node-text-inv" text-anchor="middle">MARCA</text>
        <text x="555" y="166" class="svg-small" text-anchor="middle">Fundidos</text>
      `)
    },
    20: {
      titulo: "Psicología del Color y Persuasión Publicitaria",
      desc: "Cada color activa asociaciones culturales distintas y exige buen contraste para ser accesible.",
      svg: wrapSvg("Paleta de psicología del color: Rojo, Azul, Amarillo, Verde y Negro", `
        <text x="320" y="32" class="svg-title" text-anchor="middle">Asociaciones frecuentes del color en comunicación visual</text>
        <circle cx="80" cy="108" r="36" fill="#dc2626"/><text x="80" y="113" class="svg-node-text-inv" text-anchor="middle">Rojo</text><text x="80" y="168" class="svg-small" text-anchor="middle">Urgencia</text>
        <circle cx="200" cy="108" r="36" fill="#2563eb"/><text x="200" y="113" class="svg-node-text-inv" text-anchor="middle">Azul</text><text x="200" y="168" class="svg-small" text-anchor="middle">Confianza</text>
        <circle cx="320" cy="108" r="36" fill="#eab308"/><text x="320" y="113" fill="#0f172a" font-weight="800" font-size="13" text-anchor="middle">Amarillo</text><text x="320" y="168" class="svg-small" text-anchor="middle">Atención</text>
        <circle cx="440" cy="108" r="36" fill="#16a34a"/><text x="440" y="113" class="svg-node-text-inv" text-anchor="middle">Verde</text><text x="440" y="168" class="svg-small" text-anchor="middle">Ecología</text>
        <circle cx="560" cy="108" r="36" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><text x="560" y="113" class="svg-node-text-inv" text-anchor="middle">Negro</text><text x="560" y="168" class="svg-small" text-anchor="middle">Lujo</text>
        <text x="320" y="206" class="svg-small" text-anchor="middle">Figuras retóricas: Metáfora · Hipérbole · Metonimia · Personificación</text>
      `)
    },
    21: {
      titulo: "Modelo de Shannon y Weaver con Interferencia (Ruido)",
      desc: "El canal puede sufrir ruidos técnicos (señal) o semánticos (malentendidos de tono).",
      svg: wrapSvg("Circuito de comunicación de Shannon y Weaver con fuente de ruido", `
        <rect x="18" y="54" width="110" height="58" rx="10" class="svg-node-primary"/><text x="73" y="88" class="svg-node-text-inv" text-anchor="middle">EMISOR</text>
        <rect x="166" y="54" width="110" height="58" rx="10" class="svg-panel"/><text x="221" y="88" class="svg-bold" text-anchor="middle">CODIFICADOR</text>
        <rect x="364" y="54" width="110" height="58" rx="10" class="svg-panel"/><text x="419" y="88" class="svg-bold" text-anchor="middle">DECODIF.</text>
        <rect x="512" y="54" width="110" height="58" rx="10" class="svg-node-accent"/><text x="567" y="88" class="svg-node-text-inv" text-anchor="middle">RECEPTOR</text>
        <line x1="128" y1="83" x2="166" y2="83" class="svg-wire-dash svg-anim-flow"/>
        <line x1="276" y1="83" x2="364" y2="83" class="svg-wire-dash svg-anim-flow"/>
        <line x1="474" y1="83" x2="512" y2="83" class="svg-wire-dash svg-anim-flow"/>
        <text x="320" y="70" class="svg-small" text-anchor="middle">CANAL</text>
        <rect x="225" y="148" width="190" height="52" rx="10" class="svg-pill-danger svg-anim-pulse"/>
        <text x="320" y="172" class="svg-pill-text" text-anchor="middle">⚡ RUIDO</text>
        <text x="320" y="190" class="svg-small-inv" text-anchor="middle">Técnico o Semántico</text>
        <line x1="320" y1="148" x2="320" y2="90" class="svg-wire-danger"/>
      `)
    },
    22: {
      titulo: "Burbujas de Filtro, Algoritmos y Bienestar ESI",
      desc: "El algoritmo amplifica lo que retiene tu atención; mirar con ojos críticos rompe la burbuja.",
      svg: wrapSvg("Diagrama de burbuja de filtro algorítmica y mirada crítica ESI", `
        <circle cx="210" cy="115" r="82" class="svg-panel-accent svg-anim-pulse"/>
        <circle cx="210" cy="115" r="46" class="svg-node-primary"/>
        <text x="210" y="112" class="svg-node-text-inv" text-anchor="middle">FEED</text>
        <text x="210" y="128" class="svg-small-inv" text-anchor="middle">Burbuja</text>
        <text x="210" y="54" class="svg-small" text-anchor="middle">Filtros · Likes · Repetición</text>
        <line x1="292" y1="115" x2="372" y2="115" class="svg-wire-dash svg-anim-flow"/>
        <rect x="374" y="42" width="240" height="146" rx="14" class="svg-panel"/>
        <text x="494" y="74" class="svg-title" text-anchor="middle">SOBERANÍA ESI</text>
        <text x="494" y="106" class="svg-text" text-anchor="middle">• Cuerpos reales sin mandatos</text>
        <text x="494" y="132" class="svg-text" text-anchor="middle">• Mi valor no se mide en likes</text>
        <text x="494" y="158" class="svg-text" text-anchor="middle">• Consentimiento digital siempre</text>
      `)
    },
    23: {
      titulo: "Protocolo de Prevención del Grooming (Ley 27.590)",
      desc: "4 pasos claros ante una sospecha: no culparse, guardar pruebas, pedir ayuda y denunciar.",
      svg: wrapSvg("Protocolo de 4 pasos contra el Grooming y líneas 102 y 137", `
        <rect x="20" y="28" width="138" height="114" rx="10" class="svg-panel"/><text x="89" y="56" class="svg-title" text-anchor="middle">1 · NO CULPARSE</text><text x="89" y="88" class="svg-small" text-anchor="middle">La culpa es 100%</text><text x="89" y="108" class="svg-small" text-anchor="middle">del agresor adulto</text>
        <rect x="174" y="28" width="138" height="114" rx="10" class="svg-panel-accent"/><text x="243" y="56" class="svg-title" text-anchor="middle">2 · PRUEBAS</text><text x="243" y="88" class="svg-small" text-anchor="middle">No borrar chats</text><text x="243" y="108" class="svg-small" text-anchor="middle">ni capturas</text>
        <rect x="328" y="28" width="138" height="114" rx="10" class="svg-panel"/><text x="397" y="56" class="svg-title" text-anchor="middle">3 · AYUDA</text><text x="397" y="88" class="svg-small" text-anchor="middle">Familia, docentes</text><text x="397" y="108" class="svg-small" text-anchor="middle">o EOE escolar</text>
        <rect x="482" y="28" width="138" height="114" rx="10" class="svg-node-primary"/><text x="551" y="56" class="svg-node-text-inv" text-anchor="middle">4 · DENUNCIA</text><text x="551" y="90" class="svg-big-inv" text-anchor="middle">102 · 137</text><text x="551" y="118" class="svg-small-inv" text-anchor="middle">Gratis 24 hs</text>
        <rect x="110" y="162" width="420" height="44" rx="22" class="svg-pill-ok"/>
        <text x="320" y="189" class="svg-pill-text" text-anchor="middle">Ley Nacional 27.590 “Mica Ortega” · Art. 131 Código Penal</text>
      `)
    },
    24: {
      titulo: "Embudo de Verificación de Fake News (5 Pasos)",
      desc: "Antes de reenviar, pasar toda noticia viral por los 5 filtros del fact-checking.",
      svg: wrapSvg("Embudo de 5 pasos de verificación informativa", `
        <text x="320" y="28" class="svg-title" text-anchor="middle">5 Filtros de Verificación antes de Reenviar</text>
        <rect x="50" y="44" width="540" height="28" rx="6" class="svg-panel"/><text x="320" y="63" class="svg-bold" text-anchor="middle">1. Fuente y autoría verificable</text>
        <rect x="90" y="78" width="460" height="28" rx="6" class="svg-panel-accent"/><text x="320" y="97" class="svg-bold" text-anchor="middle">2. Fecha real y contexto geográfico</text>
        <rect x="130" y="112" width="380" height="28" rx="6" class="svg-panel"/><text x="320" y="131" class="svg-bold" text-anchor="middle">3. Leer más allá del titular (Clickbait)</text>
        <rect x="170" y="146" width="300" height="28" rx="6" class="svg-panel-accent"/><text x="320" y="165" class="svg-bold" text-anchor="middle">4. Contraste en 2+ medios</text>
        <rect x="210" y="180" width="220" height="32" rx="16" class="svg-pill-ok"/><text x="320" y="201" class="svg-pill-text" text-anchor="middle">5. Si dudás, NO reenvíes</text>
      `)
    },
    25: {
      titulo: "Maqueta de Fanzine Escolar (4 Carillas — 16 de Septiembre)",
      desc: "Integración del 2° Trimestre: identidad visual, nota con fuentes, autopsia de imagen y decálogo.",
      svg: wrapSvg("Estructura de 4 carillas del Fanzine 16 de Septiembre", `
        <rect x="20" y="34" width="138" height="164" rx="10" class="svg-node-primary"/>
        <text x="89" y="64" class="svg-node-text-inv" text-anchor="middle">CARILLA 1</text>
        <text x="89" y="98" class="svg-small-inv" text-anchor="middle">Tapa + Marca</text>
        <text x="89" y="122" class="svg-small-inv" text-anchor="middle">Titular + Color</text>

        <rect x="174" y="34" width="138" height="164" rx="10" class="svg-panel"/>
        <text x="243" y="64" class="svg-title" text-anchor="middle">CARILLA 2</text>
        <text x="243" y="98" class="svg-small" text-anchor="middle">Nota central</text>
        <text x="243" y="122" class="svg-small" text-anchor="middle">2 fuentes / leyes</text>

        <rect x="328" y="34" width="138" height="164" rx="10" class="svg-panel-accent"/>
        <text x="397" y="64" class="svg-title" text-anchor="middle">CARILLA 3</text>
        <text x="397" y="98" class="svg-small" text-anchor="middle">Autopsia visual</text>
        <text x="397" y="122" class="svg-small" text-anchor="middle">Denot. / Connot.</text>

        <rect x="482" y="34" width="138" height="164" rx="10" class="svg-panel"/>
        <text x="551" y="64" class="svg-title" text-anchor="middle">CARILLA 4</text>
        <text x="551" y="98" class="svg-small" text-anchor="middle">Decálogo +</text>
        <text x="551" y="122" class="svg-small" text-anchor="middle">Licencia CC</text>
      `)
    },
    26: {
      titulo: "Compresión Multimedia: Con Pérdida vs. Sin Pérdida",
      desc: "Equilibrio entre tamaño liviano para compartir (JPG/MP3/MP4) y fidelidad exacta (PNG/WAV/SVG).",
      svg: wrapSvg("Comparativa de formatos multimedia con pérdida y sin pérdida", `
        <rect x="24" y="30" width="282" height="170" rx="12" class="svg-panel"/>
        <text x="165" y="62" class="svg-title" text-anchor="middle">CON PÉRDIDA (Lossy)</text>
        <text x="165" y="94" class="svg-bold" text-anchor="middle">JPG · MP3 · MP4</text>
        <text x="165" y="124" class="svg-text" text-anchor="middle">Archivos muy livianos</text>
        <text x="165" y="150" class="svg-small" text-anchor="middle">Descarta detalles imperceptibles</text>
        <text x="165" y="176" class="svg-small" text-anchor="middle">Ideal: fotos, redes y streaming</text>

        <rect x="334" y="30" width="282" height="170" rx="12" class="svg-panel-accent"/>
        <text x="475" y="62" class="svg-title" text-anchor="middle">SIN PÉRDIDA / VECTORIAL</text>
        <text x="475" y="94" class="svg-bold" text-anchor="middle">PNG · WAV · SVG</text>
        <text x="475" y="124" class="svg-text" text-anchor="middle">Fidelidad original intacta</text>
        <text x="475" y="150" class="svg-small" text-anchor="middle">Transparencias · Sin pixelado</text>
        <text x="475" y="176" class="svg-small" text-anchor="middle">Ideal: logos, edición y estudio</text>
      `)
    },
    27: {
      titulo: "Digitalización del Sonido: Onda Analógica → Muestras Digitales",
      desc: "El muestreo (Hz) toma mediciones periódicas y la cuantificación les asigna valores binarios.",
      svg: wrapSvg("Onda sonora analógica convertida en muestras digitales discretas", `
        <text x="320" y="28" class="svg-title" text-anchor="middle">Muestreo (Hz) y Cuantificación (bits) de una onda sonora</text>
        <line x1="40" y1="120" x2="600" y2="120" class="svg-wire-muted"/>
        <path d="M40 120 Q110 34 180 120 T320 120 T460 120 T600 120" fill="none" class="svg-wire-dash svg-anim-flow"/>
        <line x1="80" y1="120" x2="80" y2="82" class="svg-wire-primary"/><circle cx="80" cy="82" r="5" class="svg-fill-primary"/>
        <line x1="115" y1="120" x2="115" y2="77" class="svg-wire-primary"/><circle cx="115" cy="77" r="5" class="svg-fill-primary"/>
        <line x1="150" y1="120" x2="150" y2="94" class="svg-wire-primary"/><circle cx="150" cy="94" r="5" class="svg-fill-primary"/>
        <line x1="220" y1="120" x2="220" y2="156" class="svg-wire-primary"/><circle cx="220" cy="156" r="5" class="svg-fill-accent"/>
        <line x1="255" y1="120" x2="255" y2="163" class="svg-wire-primary"/><circle cx="255" cy="163" r="5" class="svg-fill-accent"/>
        <line x1="290" y1="120" x2="290" y2="145" class="svg-wire-primary"/><circle cx="290" cy="145" r="5" class="svg-fill-accent"/>
        <line x1="360" y1="120" x2="360" y2="82" class="svg-wire-primary"/><circle cx="360" cy="82" r="5" class="svg-fill-primary"/>
        <line x1="395" y1="120" x2="395" y2="77" class="svg-wire-primary"/><circle cx="395" cy="77" r="5" class="svg-fill-primary"/>
        <line x1="495" y1="120" x2="495" y2="156" class="svg-wire-primary"/><circle cx="495" cy="156" r="5" class="svg-fill-accent"/>
        <line x1="530" y1="120" x2="530" y2="163" class="svg-wire-primary"/><circle cx="530" cy="163" r="5" class="svg-fill-accent"/>
        <text x="320" y="206" class="svg-small" text-anchor="middle">Palabra · Música · Efectos Foley · Silencio = 4 elementos del lenguaje sonoro</text>
      `)
    },
    28: {
      titulo: "Guion de Micro-Podcast a Dos Columnas (Educar en Igualdad)",
      desc: "Sincronización entre indicaciones técnicas del operador y locución de voces (Ley 27.234).",
      svg: wrapSvg("Esquema de guion técnico-literario a dos columnas para micro-podcast", `
        <rect x="28" y="26" width="286" height="176" rx="12" class="svg-panel"/>
        <text x="171" y="54" class="svg-title" text-anchor="middle">IZQUIERDA · OPERADOR</text>
        <text x="48" y="88" class="svg-text">• 00:00 Cortina musical (PP)</text>
        <text x="48" y="116" class="svg-text">• 00:04 Baja música a fondo</text>
        <text x="48" y="144" class="svg-text">• Efecto notificación + silencio</text>
        <text x="48" y="172" class="svg-text">• 01:20 Sube cortina y fade-out</text>

        <rect x="326" y="26" width="286" height="176" rx="12" class="svg-panel-accent"/>
        <text x="469" y="54" class="svg-title" text-anchor="middle">DERECHA · LOCUCIÓN</text>
        <text x="346" y="88" class="svg-text">• (Silencio de apertura)</text>
        <text x="346" y="116" class="svg-text">• VOZ 1: Pregunta gancho</text>
        <text x="346" y="144" class="svg-text">• VOZ 2: Reflexión y derechos</text>
        <text x="346" y="172" class="svg-bold">• Cierre: Línea 144 y 102</text>
      `)
    },
    29: {
      titulo: "Escala de Planos Cinematográficos y Encuadre",
      desc: "Desde el Gran Plano General (contexto) hasta el Primer Plano (emoción) y Plano Detalle.",
      svg: wrapSvg("Cuatro encuadres cinematográficos: PG, PM, PP y PD", `
        <g transform="translate(18,30)">
          <rect width="142" height="170" rx="10" class="svg-panel"/>
          <text x="71" y="28" class="svg-bold" text-anchor="middle">PLANO GENERAL</text>
          <circle cx="71" cy="64" r="10" class="svg-fill-primary"/>
          <line x1="71" y1="74" x2="71" y2="112" class="svg-wire-primary"/>
          <line x1="56" y1="88" x2="86" y2="88" class="svg-wire-primary"/>
          <line x1="71" y1="112" x2="58" y2="136" class="svg-wire-primary"/><line x1="71" y1="112" x2="84" y2="136" class="svg-wire-primary"/>
          <text x="71" y="158" class="svg-small" text-anchor="middle">Cuerpo + entorno</text>
        </g>
        <g transform="translate(172,30)">
          <rect width="142" height="170" rx="10" class="svg-panel"/>
          <text x="71" y="28" class="svg-bold" text-anchor="middle">PLANO MEDIO</text>
          <circle cx="71" cy="70" r="16" class="svg-fill-primary"/>
          <rect x="46" y="90" width="50" height="46" rx="12" class="svg-node"/>
          <text x="71" y="158" class="svg-small" text-anchor="middle">Desde la cintura</text>
        </g>
        <g transform="translate(326,30)">
          <rect width="142" height="170" rx="10" class="svg-panel-accent"/>
          <text x="71" y="28" class="svg-title" text-anchor="middle">PRIMER PLANO</text>
          <circle cx="71" cy="92" r="32" class="svg-node-primary"/>
          <circle cx="60" cy="86" r="3" fill="#fff"/><circle cx="82" cy="86" r="3" fill="#fff"/>
          <path d="M58 104 Q71 114 84 104" fill="none" stroke="#fff" stroke-width="2.5"/>
          <text x="71" y="158" class="svg-small" text-anchor="middle">Rostro y emoción</text>
        </g>
        <g transform="translate(480,30)">
          <rect width="142" height="170" rx="10" class="svg-panel"/>
          <text x="71" y="28" class="svg-bold" text-anchor="middle">PLANO DETALLE</text>
          <rect x="40" y="64" width="62" height="62" rx="10" class="svg-node"/>
          <circle cx="71" cy="95" r="14" class="svg-fill-accent svg-anim-pulse"/>
          <text x="71" y="158" class="svg-small" text-anchor="middle">Objeto específico</text>
        </g>
      `)
    },
    30: {
      titulo: "Línea de Tiempo de Montaje y Efecto Kuleshov",
      desc: "El orden en que se ensamblan los clips construye significados nuevos en posproducción.",
      svg: wrapSvg("Etapas Pre, Pro y Posproducción y pista de montaje audiovisual", `
        <rect x="24" y="22" width="182" height="54" rx="10" class="svg-panel"/><text x="115" y="54" class="svg-bold" text-anchor="middle">1 · PREPRODUCCIÓN</text>
        <rect x="229" y="22" width="182" height="54" rx="10" class="svg-panel-accent"/><text x="320" y="54" class="svg-title" text-anchor="middle">2 · PRODUCCIÓN</text>
        <rect x="434" y="22" width="182" height="54" rx="10" class="svg-node-primary"/><text x="525" y="54" class="svg-node-text-inv" text-anchor="middle">3 · POSPRODUCCIÓN</text>
        <line x1="206" y1="49" x2="229" y2="49" class="svg-wire-dash svg-anim-flow"/>
        <line x1="411" y1="49" x2="434" y2="49" class="svg-wire-dash svg-anim-flow"/>

        <rect x="24" y="102" width="592" height="102" rx="12" class="svg-panel"/>
        <text x="42" y="126" class="svg-small">PISTA VIDEO</text>
        <rect x="130" y="110" width="130" height="28" rx="6" class="svg-node-primary"/><text x="195" y="129" class="svg-small-inv" text-anchor="middle">Clip 1 (Rostro)</text>
        <rect x="268" y="110" width="150" height="28" rx="6" class="svg-node-accent"/><text x="343" y="129" class="svg-small-inv" text-anchor="middle">Clip 2 (Contexto)</text>
        <rect x="426" y="110" width="166" height="28" rx="6" class="svg-node-primary"/><text x="509" y="129" class="svg-small-inv" text-anchor="middle">Clip 3 + Subtítulos</text>
        <text x="42" y="170" class="svg-small">PISTA AUDIO</text>
        <rect x="130" y="152" width="462" height="26" rx="6" class="svg-panel-accent"/><text x="361" y="170" class="svg-small" text-anchor="middle">Música + Voz + Efectos (Render MP4)</text>
      `)
    },
    31: {
      titulo: "Huella Digital Activa vs. Huella Digital Pasiva",
      desc: "Todo lo que publicás y todo lo que los sistemas rastrean construye tu identidad digital.",
      svg: wrapSvg("Comparación entre Huella Digital Activa y Pasiva", `
        <rect x="26" y="30" width="276" height="170" rx="12" class="svg-panel-accent"/>
        <text x="164" y="62" class="svg-title" text-anchor="middle">HUELLA ACTIVA</text>
        <text x="164" y="92" class="svg-text" text-anchor="middle">Publicás voluntariamente</text>
        <text x="164" y="122" class="svg-small" text-anchor="middle">• Fotos, historias y comentarios</text>
        <text x="164" y="146" class="svg-small" text-anchor="middle">• Formularios y reseñas</text>
        <text x="164" y="176" class="svg-bold" text-anchor="middle">Pensar antes de publicar</text>

        <rect x="338" y="30" width="276" height="170" rx="12" class="svg-panel"/>
        <text x="476" y="62" class="svg-title" text-anchor="middle">HUELLA PASIVA</text>
        <text x="476" y="92" class="svg-text" text-anchor="middle">Se recolecta sin aviso</text>
        <text x="476" y="122" class="svg-small" text-anchor="middle">• GPS, IP y modelo de equipo</text>
        <text x="476" y="146" class="svg-small" text-anchor="middle">• Cookies y tiempo de lectura</text>
        <text x="476" y="176" class="svg-bold" text-anchor="middle">Revisar permisos + 2FA</text>
      `)
    },
    32: {
      titulo: "Escudo Legal Argentino y Detección de Phishing",
      desc: "Ley 25.326 (Derechos ARCO sobre tus datos) y Ley 26.388 (Delitos Informáticos y estafas).",
      svg: wrapSvg("Marco legal argentino: Ley 25.326 Habeas Data y Ley 26.388 Delitos Informáticos", `
        <rect x="24" y="28" width="280" height="174" rx="12" class="svg-panel"/>
        <text x="164" y="58" class="svg-title" text-anchor="middle">LEY 25.326 · HABEAS DATA</text>
        <text x="164" y="92" class="svg-bold" text-anchor="middle">Derechos ARCO</text>
        <text x="164" y="120" class="svg-small" text-anchor="middle">Acceso · Rectificación</text>
        <text x="164" y="144" class="svg-small" text-anchor="middle">Cancelación · Oposición</text>
        <text x="164" y="176" class="svg-small" text-anchor="middle">Control: AAIP (Argentina)</text>

        <rect x="336" y="28" width="280" height="174" rx="12" class="svg-panel-accent"/>
        <text x="476" y="58" class="svg-title" text-anchor="middle">LEY 26.388 · DELITOS</text>
        <text x="476" y="92" class="svg-bold" text-anchor="middle">Sanciona en Código Penal</text>
        <text x="476" y="120" class="svg-small" text-anchor="middle">Acceso ilegítimo · Daño</text>
        <text x="476" y="144" class="svg-small" text-anchor="middle">Phishing y ciberestafas</text>
        <text x="476" y="176" class="svg-bold" text-anchor="middle">Nunca dictes códigos SMS</text>
      `)
    },
    33: {
      titulo: "Las 4 Cláusulas de Creative Commons (CC)",
      desc: "Licencias modulares que permiten compartir obras respetando la autoría y condiciones elegidas.",
      svg: wrapSvg("Cuatro sellos Creative Commons: BY, NC, ND y SA", `
        <text x="320" y="30" class="svg-title" text-anchor="middle">Licencias Creative Commons · Cita TASL (Título, Autor, Fuente, Licencia)</text>
        <circle cx="96" cy="108" r="42" class="svg-node-primary"/><text x="96" y="114" class="svg-big-inv" text-anchor="middle">BY</text><text x="96" y="174" class="svg-small" text-anchor="middle">Atribución</text>
        <circle cx="246" cy="108" r="42" class="svg-panel-accent"/><text x="246" y="114" class="svg-big" text-anchor="middle">NC</text><text x="246" y="174" class="svg-small" text-anchor="middle">No Comercial</text>
        <circle cx="394" cy="108" r="42" class="svg-panel"/><text x="394" y="114" class="svg-big" text-anchor="middle">ND</text><text x="394" y="174" class="svg-small" text-anchor="middle">Sin Derivadas</text>
        <circle cx="544" cy="108" r="42" class="svg-node-accent"/><text x="544" y="114" class="svg-big-inv" text-anchor="middle">SA</text><text x="544" y="174" class="svg-small" text-anchor="middle">Compartir Igual</text>
        <text x="320" y="210" class="svg-bold" text-anchor="middle">Licencia escolar recomendada: CC BY-NC-SA 4.0</text>
      `)
    },
    34: {
      titulo: "Cómo Funciona un Modelo de Lenguaje (IA Generativa)",
      desc: "Calcula probabilidades de palabras (tokens), por eso puede alucinar y exige verificación humana.",
      svg: wrapSvg("Flujo de predicción probabilística en un modelo de lenguaje LLM", `
        <rect x="20" y="66" width="144" height="78" rx="10" class="svg-panel"/>
        <text x="92" y="98" class="svg-title" text-anchor="middle">PROMPT</text>
        <text x="92" y="122" class="svg-small" text-anchor="middle">«El mate se toma...»</text>

        <rect x="220" y="40" width="200" height="130" rx="14" class="svg-node-primary"/>
        <text x="320" y="76" class="svg-node-text-inv" text-anchor="middle">LLM (Probabilidad)</text>
        <text x="320" y="106" class="svg-small-inv" text-anchor="middle">caliente (78%)</text>
        <text x="320" y="128" class="svg-small-inv" text-anchor="middle">dulce (14%)</text>
        <text x="320" y="150" class="svg-small-inv" text-anchor="middle">amargo (8%)</text>

        <rect x="476" y="66" width="144" height="78" rx="10" class="svg-panel-accent"/>
        <text x="548" y="98" class="svg-title" text-anchor="middle">VERIFICAR</text>
        <text x="548" y="122" class="svg-small" text-anchor="middle">Alucinación · Sesgo</text>

        <line x1="164" y1="105" x2="220" y2="105" class="svg-wire-dash svg-anim-flow"/>
        <line x1="420" y1="105" x2="476" y2="105" class="svg-wire-dash svg-anim-flow"/>
        <text x="320" y="204" class="svg-bold" text-anchor="middle">La IA predice estadísticas: el pensamiento crítico siempre es humano</text>
      `)
    },
    35: {
      titulo: "Ruta del Proyecto Final Integrador (ABP)",
      desc: "De la problemática barrial en José C. Paz a una campaña comunitaria real.",
      svg: wrapSvg("Cuatro fases del Proyecto Final Integrador Comunitario", `
        <line x1="80" y1="115" x2="560" y2="115" class="svg-wire-dash svg-anim-flow"/>
        <rect x="20" y="58" width="136" height="114" rx="12" class="svg-node-primary"/><text x="88" y="96" class="svg-node-text-inv" text-anchor="middle">1 · PLAN</text><text x="88" y="124" class="svg-small-inv" text-anchor="middle">Clase 35</text><text x="88" y="146" class="svg-small-inv" text-anchor="middle">Roles y tema</text>
        <rect x="174" y="58" width="136" height="114" rx="12" class="svg-panel"/><text x="242" y="96" class="svg-title" text-anchor="middle">2 · TALLER</text><text x="242" y="124" class="svg-small" text-anchor="middle">Clase 36</text><text x="242" y="146" class="svg-small" text-anchor="middle">Producción</text>
        <rect x="328" y="58" width="136" height="114" rx="12" class="svg-panel-accent"/><text x="396" y="96" class="svg-title" text-anchor="middle">3 · DEFENSA</text><text x="396" y="124" class="svg-small" text-anchor="middle">Clase 37</text><text x="396" y="146" class="svg-small" text-anchor="middle">RITE 3</text>
        <rect x="482" y="58" width="136" height="114" rx="12" class="svg-panel"/><text x="550" y="96" class="svg-title" text-anchor="middle">4 · MUESTRA</text><text x="550" y="124" class="svg-small" text-anchor="middle">Clase 38</text><text x="550" y="146" class="svg-small" text-anchor="middle">Comunidad</text>
      `)
    },
    36: {
      titulo: "Checklist de Calidad del Taller de Producción",
      desc: "Tres pilares clave antes de cerrar el artefacto: rigor conceptual, accesibilidad y licencias.",
      svg: wrapSvg("Tres pilares de calidad del Taller de Producción", `
        <rect x="24" y="34" width="182" height="162" rx="12" class="svg-panel"/>
        <text x="115" y="68" class="svg-title" text-anchor="middle">1 · RIGOR</text>
        <text x="115" y="102" class="svg-small" text-anchor="middle">Vocabulario NTICx</text>
        <text x="115" y="128" class="svg-small" text-anchor="middle">2+ fuentes o leyes</text>
        <text x="115" y="154" class="svg-small" text-anchor="middle">Líneas 102/137/144</text>

        <rect x="229" y="34" width="182" height="162" rx="12" class="svg-panel-accent"/>
        <text x="320" y="68" class="svg-title" text-anchor="middle">2 · ACCESIBILIDAD</text>
        <text x="320" y="102" class="svg-small" text-anchor="middle">Marca legible</text>
        <text x="320" y="128" class="svg-small" text-anchor="middle">Alto contraste</text>
        <text x="320" y="154" class="svg-small" text-anchor="middle">Subtítulos / Guion</text>

        <rect x="434" y="34" width="182" height="162" rx="12" class="svg-node-primary"/>
        <text x="525" y="68" class="svg-node-text-inv" text-anchor="middle">3 · ÉTICA Y CC</text>
        <text x="525" y="102" class="svg-small-inv" text-anchor="middle">Imágenes legales</text>
        <text x="525" y="128" class="svg-small-inv" text-anchor="middle">Autoría 4° 1°</text>
        <text x="525" y="154" class="svg-small-inv" text-anchor="middle">Licencia CC visible</text>
      `)
    },
    37: {
      titulo: "Defensa Oral en 8 Minutos y Coevaluación RITE 3",
      desc: "Presentación del problema, muestra del producto, argumentación técnica y mirada entre pares.",
      svg: wrapSvg("Estructura cronometrada de la defensa oral de 8 minutos", `
        <text x="320" y="34" class="svg-title" text-anchor="middle">Defensa Oral de Proyectos (8 min + 2 min preguntas)</text>
        <rect x="30" y="66" width="140" height="86" rx="12" class="svg-panel"/><text x="100" y="102" class="svg-bold" text-anchor="middle">2 min</text><text x="100" y="126" class="svg-small" text-anchor="middle">Problema barrial</text>
        <rect x="184" y="66" width="190" height="86" rx="12" class="svg-node-primary"/><text x="279" y="102" class="svg-node-text-inv" text-anchor="middle">3 min</text><text x="279" y="126" class="svg-small-inv" text-anchor="middle">Artefacto y diseño</text>
        <rect x="388" y="66" width="222" height="86" rx="12" class="svg-panel-accent"/><text x="499" y="102" class="svg-bold" text-anchor="middle">3 min</text><text x="499" y="126" class="svg-small" text-anchor="middle">Saberes NTICx + Cierre</text>
        <text x="320" y="192" class="svg-bold" text-anchor="middle">Escucha activa + Planilla de coevaluación constructiva entre pares</text>
      `)
    },
    38: {
      titulo: "Muestra Comunitaria y Cierre de Trayectorias RITE",
      desc: "Socialización en la EES N° 33 y balance anual de aprendizajes (TEA / TEP / TED).",
      svg: wrapSvg("Muestra escolar comunitaria y valoración RITE final", `
        <rect x="28" y="34" width="180" height="156" rx="12" class="svg-pill-ok"/>
        <text x="118" y="84" class="svg-big-inv" text-anchor="middle">TEA</text>
        <text x="118" y="118" class="svg-pill-text" text-anchor="middle">Avanzada</text>
        <text x="118" y="148" class="svg-small-inv" text-anchor="middle">Materia acreditada</text>

        <rect x="230" y="34" width="180" height="156" rx="12" class="svg-panel-accent"/>
        <text x="320" y="84" class="svg-big" text-anchor="middle">TEP</text>
        <text x="320" y="118" class="svg-bold" text-anchor="middle">En Proceso</text>
        <text x="320" y="148" class="svg-small" text-anchor="middle">Guía de Intensificación</text>

        <rect x="432" y="34" width="180" height="156" rx="12" class="svg-panel"/>
        <text x="522" y="84" class="svg-big" text-anchor="middle">TED</text>
        <text x="522" y="118" class="svg-bold" text-anchor="middle">Discontinua</text>
        <text x="522" y="148" class="svg-small" text-anchor="middle">Plan Dic / Feb</text>
      `)
    }
  };

  window.NTICX_VISUALS = {
    get(numero) {
      return VISUALS[numero] || null;
    },
    count() {
      return Object.keys(VISUALS).length;
    }
  };
})();
