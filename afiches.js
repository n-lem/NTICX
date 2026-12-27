// AFICHES RESUMEN IMPRIMIBLES Y PROYECTABLES PARA LAS 38 CLASES DE NTICx 4° AÑO
// EES N° 33 "16 de septiembre" (José C. Paz) | Docente: Nahuel Lemos | Ciclo Lectivo 2026

(() => {
  const MODULE_COVERS = {
    1: "assets/img/modulos/modulo-1.jpg",
    2: "assets/img/modulos/modulo-2.jpg",
    3: "assets/img/modulos/modulo-3.jpg",
    4: "assets/img/modulos/modulo-4.jpg",
    5: "assets/img/modulos/modulo-5.jpg",
    6: "assets/img/modulos/modulo-6.jpg",
    7: "assets/img/modulos/modulo-7.jpg"
  };

  const POSTERS = {
    1: {
      claves: ["La materia usa Doble Vía: carpeta desenchufada garantizada + laboratorio digital.", "El acceso a dispositivos y conectividad en el curso orienta cada aula-taller.", "El Contrato Didáctico protege el cuidado de equipos y el consentimiento digital."],
      recuerda: "Nunca fotografiar, filmar ni subir imágenes de compañeros o docentes sin permiso explícito."
    },
    2: {
      claves: ["Técnica = pasos prácticos; Tecnología = ciencia + técnica; Innovación = mejora significativa.", "La 'x' de NTICx representa la conectividad masiva, hipermedial y colaborativa.", "Frente a tecnofilia y tecnofobia elegimos el uso crítico y autónomo."],
      recuerda: "Un fósforo, un cuaderno o una rueda son tecnología; no solo lo que tiene pantalla."
    },
    3: {
      claves: ["Dato = símbolo aislado sin contexto; Información = dato procesado con sentido.", "Conocimiento = apropiación crítica para decidir, transformar y defender derechos.", "Las bases de datos (como el BNDG) preservan la memoria y restituyen identidades."],
      recuerda: "El dato se procesa; la información otorga sentido; la memoria garantiza derechos (24 de Marzo)."
    },
    4: {
      claves: ["Modelo Von Neumann: Entrada → CPU (UC + ALU) ↔ Memoria Principal → Salida.", "RAM = memoria de trabajo rápida y volátil (se borra al apagar el equipo).", "ROM = arranque de fábrica (BIOS/UEFI); SSD/Disco = almacenamiento permanente."],
      recuerda: "Si se corta la luz sin guardar, se pierde lo que estaba en la RAM, no lo guardado en el disco."
    },
    5: {
      claves: ["Periféricos: Entrada (E), Salida (S), Almacenamiento (A) y Mixtos/Comunicación (M).", "1 Byte = 8 bits (1 letra). Cada múltiplo binario (KB, MB, GB, TB) multiplica por 1.024.", "MB mide tamaño de archivo; Mbps mide velocidad de transmisión por segundo."],
      recuerda: "El espacio 'faltante' en un celular nuevo corresponde al Sistema Operativo y apps base."
    },
    6: {
      claves: ["Las computadoras usan sistema binario (0 y 1) por los dos estados eléctricos del transistor.", "Cada tarjeta binaria vale una potencia de 2 (16, 8, 4, 2, 1) de derecha a izquierda.", "El código ASCII asigna un número estándar de 8 bits (1 Byte) a cada carácter."],
      recuerda: "Con 5 bits representamos del 0 al 31; para escribir 32 hace falta agregar un 6° bit (2⁵)."
    },
    7: {
      claves: ["El Sistema Operativo administra hardware, ofrece la interfaz y gestiona archivos.", "Software Libre garantiza 4 libertades: usar, estudiar/modificar, compartir y mejorar.", "Huayra GNU/Linux y los formatos abiertos (.odt) promueven soberanía educativa."],
      recuerda: "Gratuito no significa Libre: el Software Libre se define por el acceso al código, no por el precio."
    },
    8: {
      claves: ["Una red informática conecta nodos para compartir recursos, datos y servicios.", "Escalas geográficas: PAN (personal), LAN (aula/casa), MAN (ciudad) y WAN (Internet).", "Medios guiados (UTP RJ-45, Fibra óptica con luz) vs. no guiados (Wi-Fi, 4G/5G, satélite)."],
      recuerda: "Wi-Fi no es Internet: podés tener señal Wi-Fi local (LAN) sin salida a Internet (WAN)."
    },
    9: {
      claves: ["Bus: un corte troncal cae toda la red. Anillo: circulación cerrada.", "Estrella: todos conectados a un Switch central (la más usada en escuelas y hogares).", "Malla: múltiples rutas alternativas, base de la resiliencia de Internet."],
      recuerda: "En los grupos escolares cada persona es un nodo: cuidar la convivencia fortalece toda la red."
    },
    10: {
      claves: ["Cliente-Servidor: centralizado; si el servidor se satura o apaga, los clientes quedan sin acceso.", "Peer-to-Peer (P2P): distribuido; todos los nodos comparten y descargan entre pares.", "La Nube son centros de datos físicos unidos por fibra submarina (ej. Las Toninas, PBA)."],
      recuerda: "No existe una nube inmaterial: tus archivos viven en servidores reales que consumen energía."
    },
    11: {
      claves: ["Conmutación de paquetes: un archivo se divide en paquetes numerados con IP origen/destino.", "Los Routers eligen dinámicamente la mejor ruta disponible para cada paquete.", "TCP reordena al llegar y solicita reenvío automático si algún paquete se pierde; DNS traduce nombres a IP."],
      recuerda: "Sin el sistema DNS tendríamos que memorizar direcciones IP numéricas para cada sitio web."
    },
    12: {
      claves: ["Módulo 1: Hardware, Von Neumann, unidades, binario/ASCII y Software Libre (Huayra).", "Módulo 2: PAN–WAN, medios guiados/no guiados, topologías, Nube y protocolo TCP/IP.", "En las evaluaciones mostrar siempre el procedimiento paso a paso y ejemplos claros."],
      recuerda: "El balance RITE (TEA / TEP / TED) acompaña tu trayectoria y orienta las instancias de repaso."
    },
    13: {
      claves: ["Internet es la red física global (nacida de ARPANET); la WWW es el servicio hipertextual creado en 1989.", "Tres pilares de la Web: URL (dirección), HTTP/HTTPS (protocolo cifrado) y HTML (etiquetas).", "El hipertexto permite una lectura no lineal saltando entre documentos conectados."],
      recuerda: "HTTPS cifra la conexión, pero no garantiza automáticamente que el contenido del sitio sea veraz."
    },
    14: {
      claves: ["Infoxicación = sobrecarga de datos y desinformación que dificulta hallar fuentes confiables.", "Operadores booleanos: comillas \" \", AND, OR, - (excluir), site:.gob.ar y filetype:pdf.", "5 Criterios de Oro: Autoría, Dominio, Fecha, Respaldo/Fuentes y Contraste cruzado."],
      recuerda: "El primer resultado de un buscador muchas veces es un anuncio pago, no la mejor fuente."
    },
    15: {
      claves: ["Web 1.0: estática (solo lectura). Web 2.0: social, donde el usuario es prosumidor.", "Web 3.0: semántica y metadatos interoperables. Web 4.0: predictiva, ubicua e IA.", "Las plataformas gratuitas monetizan el tiempo de atención y los datos de comportamiento."],
      recuerda: "Si un servicio digital es gratuito, preguntate siempre cómo financia sus servidores."
    },
    16: {
      claves: ["Sociedad Red (Castells): la vida social, cultural y laboral se organiza en redes digitales.", "Inteligencia Colectiva (Lévy): cooperación organizada en red (Wikipedia, Software Libre).", "La escritura colaborativa real usa comentarios respetuosos e historial de versiones."],
      recuerda: "Cooperar no es pegar párrafos aislados: es construir, revisar y firmar en conjunto."
    },
    17: {
      claves: ["Ninguna imagen es inocente: toda representación tiene intención comunicativa.", "Semiótica de Peirce: Índice (causa-efecto), Ícono (semejanza) y Símbolo (acuerdo cultural).", "El Flat Design prioriza formas simples y alto contraste para leerse rápido en pantallas."],
      recuerda: "El ícono de disquete sobrevivió como símbolo cultural de 'Guardar' aunque casi no se use el objeto."
    },
    18: {
      claves: ["Denotación = descripción literal y objetiva de lo visible (sin juicios de valor).", "Connotación = significados culturales, valores y emociones que la imagen sugiere.", "El epígrafe (texto de anclaje) puede cambiar por completo la interpretación de una foto."],
      recuerda: "Preguntate siempre qué quedó fuera del encuadre antes de creer que una foto muestra toda la realidad."
    },
    19: {
      claves: ["Logotipo = solo texto. Isotipo = solo símbolo o dibujo sin palabras.", "Imagotipo = símbolo y texto juntos pero separables. Isologo = fundidos e indivisibles.", "4 reglas de diseño: simplicidad, legibilidad, contraste accesible y prueba en blanco y negro."],
      recuerda: "Si una marca no se entiende en 3×3 cm ni en fotocopia blanco y negro, necesita simplificarse."
    },
    20: {
      claves: ["Retórica visual: Metáfora (sustitución), Hipérbole (exageración), Metonimia y Personificación.", "El color dispara asociaciones culturales (Rojo urgencia, Azul confianza, Verde ecología).", "El contraste texto/fondo garantiza legibilidad y accesibilidad para todas las personas."],
      recuerda: "Cuidado con el greenwashing: usar color verde no convierte a un producto en ecológico."
    },
    21: {
      claves: ["Modelo Shannon y Weaver: Emisor → Transmisor → Canal (con Ruidos) → Receptor → Destino.", "Ruido técnico = falla física/señal; Ruido semántico = malentendido de tono o contexto.", "Un correo formal escolar lleva Asunto claro, saludo, cuerpo ordenado y firma con curso."],
      recuerda: "Estar conectado todo el día no garantiza comunicarse efectivamente ni con respeto."
    },
    22: {
      claves: ["Economía de la atención: los algoritmos maximizan tu tiempo en pantalla.", "Burbujas de filtro y cámaras de eco refuerzan sesgos y comparación constante.", "ESI digital (Leyes 26.150 y 14.744): desarmar violencia estética, filtros irreales y mandatos."],
      recuerda: "Mi valor personal no se mide en likes; lo que ves en redes es una vidriera editada."
    },
    23: {
      claves: ["Grooming (Art. 131 CP / Ley 27.590 Mica Ortega): acoso sexual de un adulto a un menor en red.", "Diferenciar sexting consentido de difusión no consentida de imágenes (violencia digital).", "Protocolo: NO culparse, NO borrar pruebas, pedir ayuda y denunciar en Líneas 102 y 137."],
      recuerda: "La culpa nunca es de la víctima. Guardar capturas y chats es clave para actuar a tiempo."
    },
    24: {
      claves: ["Infodemia = avalancha de desinformación; las fake news apelan a miedo o indignación.", "Clickbait = titulares exagerados para ganar clics aunque el texto diga otra cosa.", "Fact-Checking en 5 pasos: Fuente, Fecha, Cuerpo, Contraste en 2+ medios y No reenviar."],
      recuerda: "Frenar una cadena dudosa en WhatsApp es un acto concreto de ciudadanía digital."
    },
    25: {
      claves: ["16 de Septiembre: memoria de los derechos del estudiante secundario (identidad EES N° 33).", "Fanzine de 4 carillas: Tapa con marca, Nota con fuentes, Autopsia visual y Decálogo CC.", "Integración evaluativa de los Módulos 3, 4 y 5 (RITE 2)."],
      recuerda: "Los medios propios dan voz a las juventudes para visibilizar derechos en la comunidad."
    },
    26: {
      claves: ["Multimedia integra texto, imagen, audio y video; Hipermedia suma navegación interactiva.", "Compresión con pérdida (Lossy): JPG, MP3, MP4 — livianos para compartir.", "Sin pérdida / Vectorial: PNG (transparencias), WAV (estudio) y SVG (no se pixela nunca)."],
      recuerda: "Elegí el formato según el objetivo: PNG/SVG para logos; JPG/MP4 para fotos y video."
    },
    27: {
      claves: ["Digitalización del sonido: Muestreo (frecuencia en Hz) + Cuantificación (bits).", "Mayor frecuencia de muestreo = mayor fidelidad sonora y mayor tamaño de archivo.", "4 elementos del lenguaje sonoro: Palabra, Música, Efectos (Foley) y Silencio."],
      recuerda: "El silencio bien ubicado genera suspenso y enfatiza el mensaje tanto como la voz."
    },
    28: {
      claves: ["Jornada Educar en Igualdad (Ley 27.234): prevención de violencias de género en redes.", "Guion técnico-literario a dos columnas: Izquierda (Operador) y Derecha (Locución).", "Micro-podcast de 90 seg: Apertura con gancho, Desarrollo reflexivo y Cierre con Línea 144."],
      recuerda: "Cronometrar la lectura en voz alta asegura un ritmo claro y natural antes de grabar."
    },
    29: {
      claves: ["Escala de planos: GPG, PG (entorno), PA, PM (diálogo), PP (emoción) y PD (objeto).", "Ángulos: Normal (igualdad), Picado (vulnerabilidad), Contrapicado (poder) y Cenital.", "El Storyboard dibuja cuadro por cuadro plano, ángulo, movimiento y audio/subtítulos."],
      recuerda: "Planificar en storyboard ahorra horas de rodaje y mejora la claridad de la historia."
    },
    30: {
      claves: ["3 etapas audiovisuales: Preproducción (guion) → Producción (rodaje) → Posproducción (edición).", "Efecto Kuleshov: el orden de montaje crea emociones nuevas sin cambiar las imágenes.", "Incluir subtítulos en la edición garantiza accesibilidad para personas sordas o hipoacúsicas."],
      recuerda: "El montaje nunca es neutral: editar es elegir qué historia y punto de vista se cuentan."
    },
    31: {
      claves: ["Huella Activa: lo que publicás (fotos, comentarios). Huella Pasiva: GPS, IP, cookies, clics.", "Higiene digital: claves largas (12+ caracteres), verificación en 2 pasos (2FA) y permisos.", "Cuidar tus datos y los de tus pares es un ejercicio diario de soberanía personal."],
      recuerda: "Revisá qué permisos de cámara, micrófono y ubicación piden tus apps instaladas."
    },
    32: {
      claves: ["Ley 25.326 (Habeas Data): Derechos ARCO — Acceso, Rectificación, Cancelación y Oposición.", "Ley 26.388 (Delitos Informáticos): sanciona acceso ilegítimo, daño informático y estafas.", "Phishing: desconfiá de urgencias falsas, dominios raros y pedidos de códigos SMS."],
      recuerda: "Ningún banco ni organismo serio te pide contraseñas ni códigos de 6 dígitos por chat."
    },
    33: {
      claves: ["Copyright © reserva todos los derechos; Creative Commons (CC) autoriza usos bajo reglas claras.", "4 cláusulas CC: BY (Atribución), NC (No Comercial), ND (Sin Derivadas), SA (Compartir Igual).", "Atribución correcta (TASL): Título, Autor, Fuente y Licencia."],
      recuerda: "'Lo saqué de Google Imágenes' no es una cita válida: usá Wikimedia Commons, Pixabay o Freesound."
    },
    34: {
      claves: ["Los LLM no piensan ni sienten: predicen estadísticamente la palabra más probable.", "Riesgos clave: Alucinaciones (datos inventados), Sesgos algorítmicos y Deepfakes.", "Prompt crítico: usar la IA como tutora para explicar o revisar, nunca para delegar el pensamiento."],
      recuerda: "Verificá siempre fechas, leyes y fuentes que devuelva una IA antes de confiar en ellas."
    },
    35: {
      claves: ["Proyecto Final Integrador (ABP): campaña comunitaria real para José C. Paz.", "5 líneas temáticas: Grooming, Fake News, ESI/Filtros, Seguridad/Phishing o Ética en IA.", "Roles equitativos y formato realizable en aula-taller con o sin conectividad."],
      recuerda: "Un buen plan con roles claros y 2 fuentes oficiales asegura un gran taller."
    },
    36: {
      claves: ["Jornada de producción en aula-taller con tutoría docente mesa por mesa.", "Control de calidad: rigor conceptual NTICx, alto contraste/subtítulos y licencia CC.", "Preparar la defensa oral de 8 minutos repartiendo los bloques entre todo el equipo."],
      recuerda: "La accesibilidad (contraste, tipografía clara y subtítulos) multiplica el alcance comunitario."
    },
    37: {
      claves: ["Defensa oral de 8 minutos + 2 minutos de preguntas defendiendo decisiones técnicas.", "Coevaluación constructiva y respetuosa entre pares con escucha activa.", "Entrega final de artefactos y autoevaluación para acreditación RITE 3."],
      recuerda: "Explicar con tus propias palabras demuestra comprensión mucho mejor que leer de memoria."
    },
    38: {
      claves: ["Muestra Escolar Comunitaria en la EES N° 33 compartiendo campañas con otros cursos.", "Metacognición anual: qué mitos digitales desarmaste y qué hábitos incorporaste.", "Balance final de trayectorias (TEA / TEP / TED) y entrega de Guías de Intensificación."],
      recuerda: "La tecnología cobra verdadero sentido cuando sirve para cuidar e incluir a tu comunidad."
    }
  };

  window.NTICX_POSTERS = {
    get(numero) {
      return POSTERS[numero] || null;
    },
    getModuleCover(modId) {
      return MODULE_COVERS[modId] || MODULE_COVERS[1];
    },
    count() {
      return Object.keys(POSTERS).length;
    }
  };
})();
