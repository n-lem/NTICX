# MANUAL DEL ESTUDIANTE DE NTICx
## Nuevas Tecnologías de la Información y la Conectividad
### 4° Año - Escuela de Educación Secundaria | Provincia de Buenos Aires

**Institución:** EES N° 33 “16 de septiembre” (José C. Paz)  
**Docente:** Nahuel Lemos | **Ciclo Lectivo:** 2026  
**Nombre del Estudiante:** __________________________________________________  
**Curso y División:** 4° 1°

---

## BIENVENIDA AL CURSO DE NTICx

¡Hola! Te damos la bienvenida a **NTICx**. Vivimos rodeados de pantallas, redes sociales, videos y algoritmos de inteligencia artificial. Usamos el celular para hablar con amigos, escuchar música, ver series o jugar online. Pero... **¿alguna vez te preguntaste qué pasa realmente detrás de la pantalla?**

* ¿Cómo viaja un mensaje de WhatsApp desde tu casa en José C. Paz hasta el otro lado del mundo en menos de un segundo?
* ¿Por qué una computadora, siendo tan rápida, en el fondo solo entiende ceros y unos ($0$ y $1$)?
* ¿Quién es el dueño de la información que subís a Internet?
* ¿Cómo te manipulan los avisos publicitarios y los filtros de belleza?
* ¿Qué leyes te protegen en Argentina si alguien usa tus fotos o te acosa por redes?

El objetivo de esta materia **no es convertirte en un usuario obediente que solo sabe hacer clics**, sino darte las herramientas para que entiendas la tecnología, no te dejes engañar, puedas crear tus propios contenidos y ejerzas plenamente tu **ciudadanía digital**.

---

## ÍNDICE DEL MANUAL

* [MÓDULO 1: Alfabetización Informática-Computacional](#módulo-1-alfabetización-informática-computacional)
* [MÓDULO 2: Alfabetización en Redes Digitales de Información](#módulo-2-alfabetización-en-redes-digitales-de-información)
* [MÓDULO 3: Alfabetización en Manejo de la Información](#módulo-3-alfabetización-en-manejo-de-la-información)
* [MÓDULO 4: Alfabetización en Manejo de Componentes de Imagen Visual](#módulo-4-alfabetización-en-manejo-de-componentes-de-imagen-visual)
* [MÓDULO 5: Alfabetización en Medios Digitales de Comunicación y Colaboración](#módulo-5-alfabetización-en-medios-digitales-de-comunicación-y-colaboración)
* [MÓDULO 6: Alfabetización Multimedia](#módulo-6-alfabetización-multimedia)
* [MÓDULO 7: Alfabetización en Ciudadanía Digital](#módulo-7-alfabetización-en-ciudadanía-digital)
* [GLOSARIO TERMINOLÓGICO DE LA A a la Z](#glosario-terminológico-de-la-a-a-la-z)

---

# MÓDULO 1: Alfabetización Informática-Computacional

![Portada del Módulo 1: Alfabetización Informática-Computacional](assets/img/modulos/modulo-1.jpg)

## 1.1. Técnica, Tecnología e Innovación: ¿De dónde venimos?
A menudo usamos las palabras "técnica" y "tecnología" como si fueran sinónimos, pero no lo son:
* **Técnica:** Es un procedimiento, un conjunto de pasos o habilidades prácticas que realiza el ser humano para lograr un resultado (por ejemplo: la técnica para pintar una pared, encender fuego con dos piedras o patear un tiro libre).
* **Tecnología:** Es la aplicación del conocimiento científico organizado, junto con la técnica, para diseñar y fabricar herramientas, máquinas y sistemas que resuelven necesidades humanas. Un libro, una tijera y una rueda son tecnología, al igual que una computadora cuántica.
* **Innovación:** Ocurre cuando se introduce una novedad que transforma o mejora significativamente una tecnología existente (por ejemplo: pasar del teléfono fijo de disco al smartphone con pantalla táctil).

### De las TIC a las NTICx
1. **TIC (Tecnologías de la Información y la Comunicación):** Abarcan los medios tradicionales que permitieron transmitir información a distancia (la radio AM/FM, la televisión abierta, el telégrafo, el teléfono analógico).
2. **NTIC (Nuevas Tecnologías de la Información y la Comunicación):** Nacen con la digitalización y las computadoras personales en la segunda mitad del siglo XX.
3. **NTICx (Nuevas Tecnologías de la Información y la Conectividad):** La letra **"x"** representa la **conectividad ubicua y masiva**. Ya no se trata solo de tener una computadora aislada para escribir textos; se trata de dispositivos interconectados en tiempo real a nivel global, redes sociales, trabajo en la nube, hipermedialidad y colaboración permanente.

---

## 1.2. Datos, Información y Conocimiento
Una computadora no "sabe" nada por sí misma. Procesa datos para que los humanos construyamos conocimiento:
* **Dato:** Es la unidad mínima, un hecho aislado, un símbolo o un número sin contexto (Ejemplo: `38`, `Lunes`, `30.000`). Por sí solo, un dato no nos dice nada.
* **Información:** Es un conjunto de datos organizados, estructurados y puestos en contexto que transmiten un significado claro (Ejemplo: *"En el año lectivo 2026 tendremos 38 clases de NTICx los días lunes"*).
* **Conocimiento:** Es la apropiación, interpretación y aplicación crítica que una persona o comunidad hace de esa información para tomar decisiones, transformar su realidad o defender sus derechos.

> [!NOTE]
> **Dato y Memoria Colectiva:** En Argentina, la digitalización de datos históricos y la creación del **Banco Nacional de Datos Genéticos (BNDG)** demostraron que los datos bien organizados salvan vidas y restituyen derechos humanos fundamentales, permitiendo recuperar la verdadera identidad biológica de nietos apropiados durante la última dictadura cívico-militar.

---

## 1.3. ¿Cómo funciona una Computadora? El Modelo Von Neumann

![Ilustración de arquitectura interna: placa madre, CPU, RAM, SSD y buses de datos](assets/img/manual/arquitectura-pc.jpg)
Todas las computadoras modernas (desde una supercomputadora hasta tu celular o la netbook de la escuela) siguen la arquitectura propuesta por el matemático **John von Neumann** en 1945:

```
┌────────────────────────────────────────────────────────────────────────┐
│                      SISTEMA DE COMPUTACIÓN                            │
│                                                                        │
│   ┌───────────────┐     ┌───────────────────────┐    ┌─────────────┐   │
│   │ DISPOSITIVOS  │     │   CPU (PROCESADOR)    │    │ DISPOSITIVOS│   │
│   │  DE ENTRADA   │────▶│ ┌────────┐ ┌────────┐ │───▶│  DE SALIDA  │   │
│   │ (Teclado/Mic) │     │ │   UC   │ │  ALU   │ │    │ (Pantalla/  │   │
│   └───────────────┘     │ └────────┘ └────────┘ │    │  Parlantes) │   │
│                         └───────────┬───────────┘    └─────────────┘   │
│                                     │                                  │
│                                     ▼                                  │
│                         ┌───────────────────────┐                      │
│                         │   MEMORIA PRINCIPAL   │                      │
│                         │      (RAM / ROM)      │                      │
│                         └───────────────────────┘                      │
└────────────────────────────────────────────────────────────────────────┘
```

1. **CPU (Unidad Central de Procesamiento):** Es el "cerebro" de la máquina. Se divide en:
   * **UC (Unidad de Control):** Es el director de orquesta. Busca las instrucciones en la memoria, las interpreta y le indica a cada componente qué hacer y cuándo.
   * **ALU (Unidad Aritmético-Lógica):** Es la calculadora ultrarrápida. Realiza operaciones matemáticas (sumas, restas) y comparaciones lógicas (mayor que, menor que, igual a).
2. **Memoria RAM (Random Access Memory):** Es la memoria de trabajo temporal. Es **volátil** (si se corta la luz o se apaga el equipo, todo lo que estaba en la RAM se borra). Allí se cargan los programas y documentos que estás usando en el momento.
3. **Memoria ROM (Read Only Memory):** Es de sólo lectura y **no volátil**. Viene grabada de fábrica con las instrucciones indispensables para el arranque de la computadora (la BIOS / UEFI).
4. **Almacenamiento Secundario (Disco Rígido / SSD / Pendrive):** Es la memoria permanente donde guardamos archivos, fotos y el sistema operativo para que no se pierdan al apagar el equipo.

---

## 1.4. Periféricos y Unidades de Medida
Los **periféricos** son los dispositivos externos conectados a la placa madre:
* **De Entrada (E):** Introducen datos al sistema (Teclado, mouse, micrófono, cámara web, escáner).
* **De Salida (S):** Muestran los resultados del procesamiento (Monitor, parlantes, auriculares, impresora).
* **De Almacenamiento (A):** Guardan información (Disco SSD, memoria USB, tarjeta micro SD).
* **De Comunicación (C):** Conectan la computadora con otras máquinas (Placa de red Wi-Fi, puerto Ethernet, módem).
* **Mixtos (E/S):** Cumplen ambas funciones simultáneamente (Pantalla táctil del celular, casco de realidad virtual).

### La Escala de Medida Digital:
En el mundo digital, la unidad mínima es el **bit** (un $0$ o un $1$). Un conjunto de 8 bits forma un **Byte**, que equivale a una letra o carácter:

$$\mathbf{1 \text{ Byte}} = 8 \text{ bits} \quad (\text{Ej: } 01000001 = \text{'A'})$$

| Unidad | Abreviatura | Equivalencia exacta | Equivalencia aproximada | Ejemplo cotidiano |
| :--- | :---: | :---: | :---: | :--- |
| **Kilobyte** | **KB** | $1024 \text{ Bytes}$ | $1.000 \text{ Bytes}$ | Un párrafo de texto simple. |
| **Megabyte** | **MB** | $1024 \text{ KB}$ | $1.000.000 \text{ Bytes}$ | Una canción en MP3 (~4 MB) o una foto (~3 MB). |
| **Gigabyte** | **GB** | $1024 \text{ MB}$ | $1.000.000.000 \text{ Bytes}$ | Una película en HD (~2 GB) o la memoria del celular (64-128 GB). |
| **Terabyte** | **TB** | $1024 \text{ GB}$ | $10^{12} \text{ Bytes}$ | Un disco rígido externo masivo (1 a 4 TB). |
| **Petabyte** | **PB** | $1024 \text{ TB}$ | $10^{15} \text{ Bytes}$ | Servidores de video de YouTube o Netflix. |

---

## 1.5. El Sistema Binario
Los seres humanos usamos el **sistema decimal** (base 10, con dígitos del 0 al 9) porque tenemos 10 dedos en las manos. Las computadoras usan el **sistema binario** (base 2, con dígitos 0 y 1) porque sus circuitos electrónicos funcionan con transistores que solo tienen dos estados físicos: **con corriente (1)** o **sin corriente (0)**.

### ¿Cómo escribir números en binario?
Cada posición de derecha a izquierda vale el doble de la anterior (potencias de 2):

| Posición: | $2^4 = 16$ | $2^3 = 8$ | $2^2 = 4$ | $2^1 = 2$ | $2^0 = 1$ | **Suma Decimal** |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Número 9: | 0 | 1 | 0 | 0 | 1 | $8 + 1 = 9$ |
| Número 22: | 1 | 0 | 1 | 1 | 0 | $16 + 4 + 2 = 22$ |

---

## 1.6. Software: El Alma de la Máquina
El hardware es el cuerpo físico; el **software** es el conjunto de programas, instrucciones y datos lógicos que le dicen al hardware qué hacer.

* **Software de Sistema (Sistema Operativo):** Es el programa maestro que administra los recursos de la máquina y permite al usuario interactuar con ella (Windows, GNU/Linux, Android, macOS).
* **Software de Aplicación:** Programas creados para tareas específicas del usuario (procesadores de texto como Word o LibreOffice Writer, navegadores web, reproductores de música, juegos).

### El Debate Ético: Software Propietario vs. Software Libre
* **Software Propietario (Privativo):** El código fuente es secreto. El usuario compra una "licencia de uso", pero no tiene derecho a ver cómo funciona, modificarlo ni compartirlo libremente (Ej: Microsoft Windows, Adobe Photoshop).
* **Software Libre (Free Software):** Respeta la libertad de los usuarios y la comunidad. Creado por Richard Stallman y la Free Software Foundation, garantiza **4 libertades esenciales**:
  1. **Libertad 0:** Usar el programa con cualquier propósito.
  2. **Libertad 1:** Estudiar cómo funciona el código y cambiarlo para adaptarlo a tus necesidades.
  3. **Libertad 2:** Distribuir copias para ayudar a tu comunidad.
  4. **Libertad 3:** Mejorar el programa y publicar tus mejoras para beneficio de todos.

> [!TIP]
> **¿Por qué la escuela pública usa Huayra Linux?**  
> Huayra es una distribución de GNU/Linux desarrollada en Argentina para el programa Conectar Igualdad. Es software libre, soberano, gratuito, no consume recursos innecesarios y garantiza que cualquier estudiante pueda aprender computación sin pagar licencias millonarias a empresas extranjeras.

---

# MÓDULO 2: Alfabetización en Redes Digitales de Información

![Portada del Módulo 2: Redes Digitales de Información](assets/img/modulos/modulo-2.jpg)

## 2.1. ¿Qué es una Red Informática y por qué existe?
Una **red informática** es un conjunto de computadoras y dispositivos (llamados **nodos**) interconectados entre sí mediante cables o señales inalámbricas con el objetivo de **compartir recursos, datos y servicios** (como una impresora, archivos escolares, servidores de videojuegos o acceso a Internet).

Antes de las redes, si en una oficina con 15 computadoras hacía falta imprimir un trabajo, había que copiar el archivo en un disquete o pendrive y caminar hasta la única PC con impresora. Las redes resolvieron eso permitiendo la comunicación instantánea, el trabajo colaborativo y el respaldo centralizado de la información.

### Medios de Transmisión: ¿Por dónde viajan los datos?
Para que dos dispositivos se comuniquen necesitan un canal físico. Los dividimos en **medios guiados** (cables) y **medios no guiados** (ondas electromagnéticas por el aire):

| Medio | Tipo | Qué transporta | Alcance / Velocidad | Ventajas y límites reales |
| :--- | :---: | :--- | :--- | :--- |
| **Cable UTP (Par trenzado)** | Guiado | Pulsos eléctricos | Hasta 100 m / 100 Mbps a 10 Gbps | Económico y flexible; usa conectores **RJ-45**. Es el estándar en aulas y oficinas. |
| **Cable Coaxial** | Guiado | Pulsos eléctricos | Varios cientos de metros | Más blindado contra interferencias; muy usado en TV por cable e Internet domiciliario. |
| **Fibra Óptica** | Guiado | **Pulsos de luz** | Cientos de km / Gbps a Tbps | Inmune a interferencias eléctricas y ultrarrápida. Conecta ciudades y continentes bajo el mar. |
| **Wi-Fi** | No guiado | Ondas de radio | 10 a 50 m en interiores | Cómodo y sin cables, pero paredes gruesas o muchos dispositivos reducen la señal. |
| **Bluetooth** | No guiado | Ondas de radio | Hasta 10 m | Bajo consumo eléctrico; ideal para auriculares, parlantes y transferencia corta. |
| **Red Celular (4G / 5G)** | No guiado | Ondas de radio | Cobertura por antenas (celdas) | Permite movilidad en toda la ciudad; depende de la saturación de la antena y el plan de datos. |
| **Satélite** | No guiado | Microondas | Cobertura global / zonas rurales | Llega donde no hay cables, aunque suele tener mayor latencia (demora de ida y vuelta). |

---

## 2.2. Clasificación de Redes por su Alcance Geográfico
Según el territorio físico que abarcan, las redes se clasifican en cuatro grandes escalas:

1. **PAN (Personal Area Network — Red de Área Personal):** Cubre pocos metros alrededor de una persona. *Ejemplo:* tu celular conectado por Bluetooth a unos auriculares y a un reloj inteligente.
2. **LAN (Local Area Network — Red de Área Local):** Conecta equipos dentro de un mismo edificio, casa o escuela. *Ejemplo:* las netbooks de la sala de computación de la EES N° 33 conectadas al router escolar.
3. **MAN (Metropolitan Area Network — Red de Área Metropolitana):** Interconecta varias LAN dentro de una misma ciudad o partido. *Ejemplo:* la red de fibra que une sedes municipales, hospitales y cámaras de monitoreo en José C. Paz.
4. **WAN (Wide Area Network — Red de Área Amplia):** Abarca provincias, países y continentes enteros. **Internet es la red WAN más grande del planeta.**

---

## 2.3. Topologías de Red: El Mapa de Conexiones
La **topología** describe la forma en que están conectados los nodos de una red (físicamente por cables o lógicamente por cómo circula el tráfico):

```
  BUS:        [PC1]───[PC2]───[PC3]───[PC4]   (Si se corta el cable central, cae toda la red)

  ANILLO:     [PC1]───[PC2]
                │       │                     (Circulación cerrada; un corte interrumpe el ciclo)
              [PC4]───[PC3]

  ESTRELLA:        [PC1]
                     │
              [PC4]─[SWITCH]─[PC2]            (La más usada hoy: si cae un cable, el resto sigue)
                     │
                   [PC3]

  MALLA:      [N1]───[N2]
               │ ╲ ╱ │                        (Múltiples rutas alternativas: base de Internet)
              [N4]───[N3]
```

| Topología | Ventaja principal | Punto débil (falla crítica) | Uso típico |
| :--- | :--- | :--- | :--- |
| **Bus** | Usa poco cable y es barata de instalar. | Si se corta el cable troncal, se desconecta toda la red. | Redes antiguas y simples. |
| **Anillo** | Ordenado; cada nodo regenera la señal. | Un corte o nodo apagado detiene la circulación (salvo doble anillo). | Algunas redes industriales o metropolitanas. |
| **Estrella** | Fácil de detectar fallas; si se corta un cable solo cae esa PC. | Si se rompe o apaga el *Switch/Router* central, nadie se comunica. | Hogares, escuelas, oficinas. |
| **Malla** | Altísima tolerancia a fallas: si una ruta cae, busca otro camino. | Mayor costo y complejidad de cableado/configuración. | Troncales de Internet y redes críticas. |

> [!NOTE]
> **Redes y Convivencia Escolar:** En un grupo de WhatsApp escolar, cada compañero o compañera es un **nodo** de la red. Cuando se agrede, se ridiculiza o se excluye a alguien en el grupo, se "rompe el enlace" de convivencia. Construir acuerdos grupales protege la red humana igual que un buen protocolo protege una red técnica.

---

## 2.4. Modelos de Red y Desmitificación de "La Nube" (*Cloud Computing*)
No todas las redes reparten el trabajo de la misma manera:

* **Modelo Cliente-Servidor (Centralizado):** Un equipo potente llamado **Servidor** almacena la información y responde pedidos 24/7 (ej. un servidor web, el correo electrónico o una plataforma de streaming). Los **Clientes** (tu celular, tu netbook) envían solicitudes y muestran la respuesta. *Límite:* si el servidor se satura o se cae, ningún cliente puede trabajar.
* **Modelo Peer-to-Peer / P2P (Distribuido entre pares):** No existe un único servidor jefe. Cada computadora conectada funciona al mismo tiempo como cliente (descarga) y como servidor (comparte partes de archivos con otros). *Ejemplos:* redes BitTorrent, sistemas descentralizados de intercambio de archivos.

### ¿Dónde está realmente "La Nube"?

![Desmitificando La Nube: cables submarinos de fibra óptica y centros de datos físicos](assets/img/manual/nube-datacenter.jpg)
Cuando guardás una foto en Google Drive, subís un video a TikTok o editás un documento compartido, ese archivo **no flota en el cielo**: se guarda físicamente en **centros de datos (*data centers*)**, edificios gigantescos llenos de miles de servidores refrigerados las 24 horas que consumen enormes cantidades de electricidad y agua.

> [!TIP]
> **Dato local (Provincia de Buenos Aires):** Casi todo el tráfico de Internet que conecta a la Argentina con el resto del mundo entra y sale por **cables submarinos de fibra óptica** que amarran en la localidad bonaerense de **Las Toninas**. Cada vez que mandás un mensaje o buscás algo, tus datos viajan físicamente por fibra hasta esos puntos de intercambio.

---

## 2.5. ¿Cómo viaja un mensaje en Internet? Protocolo TCP/IP y DNS
Internet funciona gracias a un conjunto de reglas comunes llamado **TCP/IP** que permite que computadoras de distintas marcas y sistemas operativos se entiendan entre sí:

1. **Dirección IP (Internet Protocol):** Es el número identificador de cada dispositivo en la red (por ejemplo, una **IP privada** dentro de tu casa como `192.168.1.15`, y una **IP pública** asignada por tu proveedor de Internet para salir al mundo).
2. **DNS (Sistema de Nombres de Dominio):** Como a los humanos nos cuesta recordar números como `142.250.79.14`, el DNS actúa como una agenda telefónica gigante que traduce nombres legibles (`abc.gob.ar`) a direcciones IP numéricas.
3. **Conmutación de Paquetes (Protocolo TCP):** Un archivo o mensaje largo nunca viaja entero en un solo bloque porque saturaría las líneas. El protocolo **TCP** lo divide en pequeños **paquetes** numerados. Cada paquete lleva:
   * **IP de origen** (quién envía),
   * **IP de destino** (a quién va),
   * **Número de secuencia** (ej. `Paquete 2 de 4`),
   * **Fragmento de datos**.
4. **Enrutamiento (Routers):** En el camino, distintos **routers** leen la IP de destino y envían cada paquete por la ruta menos congestionada. Por eso, dos paquetes del mismo mensaje pueden viajar por caminos distintos y llegar desordenados.
5. **Reensamblado y Confiabilidad:** Al llegar a destino, TCP ordena los paquetes (`1, 2, 3, 4`). Si nota que el paquete `2` se perdió en el camino, **pide automáticamente su reenvío** antes de mostrar el mensaje completo.

---

## 2.6. Mitos Frecuentes y Guía de Repaso del Módulo 2

### Mitos que conviene desarmar
* *"El Wi-Fi es Internet":* **Falso.** Wi-Fi es solo el medio inalámbrico local (LAN). Podés tener señal Wi-Fi al máximo y no tener salida a Internet (WAN) si se cortó el enlace de tu proveedor.
* *"En la nube los archivos no ocupan espacio ni gastan energía":* **Falso.** Ocupan discos reales en servidores remotos y tienen una huella ambiental concreta.

### Preguntas de repaso para estudiar
1. ¿Qué diferencia práctica existe entre un cable UTP y la fibra óptica? ¿Por qué la fibra se usa en cables submarinos?
2. Da un ejemplo propio y cotidiano de una red PAN, una LAN, una MAN y una WAN.
3. Si en una sala escolar con 20 computadoras se corta el cable de la PC N° 7 y el resto sigue funcionando, ¿qué topología tiene la sala?
4. Explicá con tus palabras por qué "la nube son computadoras de otra persona".
5. ¿Qué pasaría en Internet si un paquete de datos se perdiera y no existiera el protocolo TCP?
6. ¿Qué función cumple el **DNS** cuando escribís una dirección web en el navegador?

---

# MÓDULO 3: Alfabetización en Manejo de la Información

![Portada del Módulo 3: Alfabetización en Manejo de la Información](assets/img/modulos/modulo-3.jpg)

## 3.1. De ARPANET a la World Wide Web: Internet no es la Web
Aunque en la vida cotidiana usemos las dos palabras como sinónimos, **Internet** y la **Web** no son lo mismo:

* **Internet** es la red física global (cables submarinos, fibra óptica, routers, antenas y servidores) que nació a fines de los años 60 a partir de **ARPANET**, un proyecto estadounidense pensado para conectar universidades y centros de investigación.
* **World Wide Web (WWW)** es uno de los servicios que funcionan *sobre* Internet (otros servicios son el correo electrónico, la mensajería instantánea o las videollamadas). Fue inventada en **1989** por **Tim Berners-Lee** en el CERN (Suiza) para compartir documentos científicos conectados entre sí mediante **hipertexto** (textos con enlaces o *hipervínculos* que permiten saltar de un tema a otro de manera no lineal).

### Los Tres Pilares Técnicos de la Web
1. **URL (Uniform Resource Locator):** Es la dirección única de cada recurso en la Web.
```
  https://   www.abc.gob.ar   /secundaria/nticx.html
  ────────   ──────────────   ──────────────────────
  Protocolo   Dominio (.gob     Ruta y archivo específico
  seguro      = gobierno, .ar   dentro del servidor
              = Argentina)
```
2. **HTTP / HTTPS (HyperText Transfer Protocol):** Es el protocolo que usa tu navegador para pedir una página a un servidor y recibirla. La **"S"** final de **HTTPS** indica que la comunicación viaja **cifrada** (segura contra escuchas en el camino).
3. **HTML (HyperText Markup Language):** Es el lenguaje de etiquetas que define la estructura de cualquier página web. Ejemplo mínimo que podés escribir en un Bloc de notas y abrir en cualquier navegador:

```html
<!doctype html>
<html lang="es">
  <body>
    <h1>Mi primera página en NTICx</h1>
    <p>El hipertexto permite enlazar documentos en red.</p>
    <a href="https://www.abc.gob.ar">Ir al portal educativo</a>
  </body>
</html>
```

---

## 3.2. Infoxicación, Búsquedas Avanzadas y Operadores Booleanos
Hoy el problema principal al investigar ya no es la falta de información, sino la **infoxicación**: una sobrecarga masiva de datos, copias repetidas, publicidad encubierta y noticias falsas que nos impide encontrar fuentes confiables.

Para filtrar millones de resultados en segundos, los buscadores utilizan la **lógica booleana** (creada por el matemático George Boole):

| Operador / Comando | Qué hace en el buscador | Ejemplo práctico | Resultado esperado |
| :---: | :--- | :--- | :--- |
| **`" "`** (Comillas) | Busca la **frase exacta**, palabra por palabra. | `"Ley Mica Ortega"` | Evita páginas que mencionen "ley" y "Ortega" por separado. |
| **`AND`** (o espacio) | Exige que aparezcan **todos** los términos. | `Von Neumann AND memoria RAM` | Solo resultados que contengan ambos conceptos. |
| **`OR`** | Acepta **cualquiera** de las opciones (amplía búsqueda). | `software libre OR código abierto` | Incluye páginas que usen uno u otro término. |
| **`-`** (Menos / NOT) | **Excluye** palabras no deseadas. | `jaguar -auto -concesionaria` | Busca el animal y elimina resultados de autos. |
| **`site:`** | Limita la búsqueda a un sitio o tipo de dominio. | `grooming site:.gob.ar` | Solo información oficial del Estado argentino. |
| **`filetype:`** | Filtra por formato de archivo específico. | `diseño curricular NTICx filetype:pdf` | Devuelve únicamente documentos PDF descargables. |

### Los 5 Criterios de Oro para Validar una Fuente Web
Antes de copiar o citar información para un trabajo escolar, revisá estos cinco puntos:
1. **Autoría:** ¿Quién firma el texto? ¿Es una institución educativa, organismo oficial, especialista o un autor anónimo?
2. **Dominio y origen:** Las extensiones orientan sobre el tipo de sitio: `.gob.ar` (gobierno), `.edu.ar` (educación/universidades), `.org` (organizaciones), `.com` (comercial).
3. **Actualización:** ¿Tiene fecha de publicación? En tecnología, leyes o ciencia, un artículo de 2011 puede estar completamente desactualizado.
4. **Respaldo y fuentes:** ¿Cita datos verificables, leyes, investigaciones o enlaces a fuentes primarias?
5. **Contraste cruzado:** Nunca te quedes con el primer resultado patrocinado. Contrastá la información en al menos **dos fuentes independientes**.

---

## 3.3. Evolución Histórica de la Web: De la Web 1.0 a la Web 4.0
La Web cambió profundamente desde 1990 hasta hoy, transformando el papel que cumplimos como usuarios:

| Etapa | Años aprox. | Rol del usuario | Características clave | Ejemplos |
| :--- | :---: | :--- | :--- | :--- |
| **Web 1.0** *(Estática / Lectura)* | 1990 – 2000 | **Consumidor pasivo** (solo lee) | Páginas fijas hechas por expertos (*webmasters*), sin comentarios ni interacción. | Portales informativos iniciales, páginas personales estáticas. |
| **Web 2.0** *(Social / Participativa)* | 2004 – actualidad | **Prosumidor** (consume y produce) | Cualquiera publica, comenta, edita y comparte en comunidad. | Wikipedia, YouTube, blogs, Instagram, TikTok, Google Docs. |
| **Web 3.0** *(Semántica / Conectada)* | 2010 en adelante | Usuario con datos estructurados | Metadatos e interoperabilidad: las máquinas interpretan significados y relacionan bases de datos. | Mapas con tráfico en vivo, búsquedas semánticas, datos abiertos. |
| **Web 4.0** *(Ubicua / Predictiva / IA)* | Actualidad | Usuario asistido por algoritmos | Inteligencia Artificial generativa, asistentes por voz, predicción de conductas e Internet de las Cosas (IoT). | ChatGPT, Gemini, recomendaciones algorítmicas, casas conectadas. |

> [!IMPORTANT]
> **Debate crítico de aula:** En la Web 2.0 y 4.0 usamos casi todas las redes sociales "gratis". Pero mantener servidores y programadores cuesta miles de millones de dólares. Si vos no pagás por el servicio, **¿cuál es el producto que las plataformas venden?** Tu atención, tu tiempo en pantalla y tus datos de comportamiento para publicidad segmentada.

---

## 3.4. Cibercultura, Sociedad Red e Inteligencia Colectiva
La expansión de Internet creó una nueva cultura digital llamada **cibercultura**, con nuevas formas de aprender, organizarse y producir saberes:

* **Sociedad Red (Manuel Castells):** Vivimos en una sociedad donde la economía, la política, la educación y los vínculos cotidianos se organizan en redes digitales globales. Estar desconectado hoy implica una forma de exclusión llamada **brecha digital**.
* **Inteligencia Colectiva (Pierre Lévy):** Nadie lo sabe todo, pero todos sabemos algo. Cuando miles de personas colaboran en red bajo reglas claras, pueden construir obras gigantescas que ningún individuo solo podría lograr (por ejemplo, **Wikipedia**, el software libre como **GNU/Linux** o los mapas abiertos de **OpenStreetMap**).
* **Escritura Colaborativa:** Herramientas como documentos compartidos y wikis permiten que varias personas redacten juntas dejando un **historial de cambios**, comentarios y citas de fuentes, fomentando la co-autoría respetuosa.

---

## 3.5. Mitos Frecuentes y Guía de Repaso del Módulo 3

### Mitos que conviene desarmar
* *"El primer resultado de Google es siempre el más verdadero":* **Falso.** Muchas veces los primeros resultados son anuncios pagos ("Patrocinado") o sitios optimizados para conseguir clics, no para informar con rigor.
* *"Wikipedia no sirve para nada":* **Falso.** Es un excelente punto de partida para entender un tema y **consultar las fuentes bibliográficas citadas al pie**, aunque nunca debe ser la única fuente ni copiarse sin verificar.

### Preguntas de repaso para estudiar
1. Explicá la diferencia entre **Internet** y la **World Wide Web**.
2. Desarmá la URL `https://www.argentina.gob.ar/educacion/becas` indicando protocolo, dominio y ruta.
3. Escribí una búsqueda booleana que encuentre documentos PDF oficiales sobre *derechos del estudiante* en Argentina sin incluir resultados de Wikipedia.
4. ¿Qué significa ser **prosumidor** y en qué etapa de la Web surgió este rol?
5. ¿Qué relación existe entre **inteligencia colectiva** y el funcionamiento de una wiki con historial de cambios?

---

# MÓDULO 4: Alfabetización en Manejo de Componentes de Imagen Visual

![Portada del Módulo 4: Componentes de Imagen Visual](assets/img/modulos/modulo-4.jpg)

## 4.1. La Imagen como Mensaje: Semiótica y Signos Visuales
Cada día vemos cientos de imágenes en pantallas, carteles callejeros, envases y redes sociales. Aunque parezcan "naturales", **ninguna imagen es inocente**: alguien eligió qué mostrar, qué dejar fuera del encuadre, qué iluminación usar, qué colores destacar y qué emoción provocar.

La **semiótica** es la disciplina que estudia los signos y cómo construimos significados. El filósofo **Charles Sanders Peirce** clasificó los signos en tres grandes categorías:

| Tipo de signo | Relación con lo que representa | Ejemplos cotidianos y digitales |
| :--- | :--- | :--- |
| **Índice (o Indicio)** | Relación física real de **causa-efecto** o proximidad. | Humo (fuego), huella en el barro (alguien caminó), ícono de batería roja parpadeando por falta de carga real. |
| **Ícono** | Relación de **semejanza visual** (se parece al objeto real). | Dibujo de una lupa (buscar), silueta de impresora, fotografía de perfil, plano de la escuela. |
| **Símbolo** | Relación **convencional / cultural** (no se parece físicamente; lo aprendemos en sociedad). | Bandera argentina, señal de prohibido estacionar, signo `@`, corazón como símbolo de "Me gusta", paloma de la paz. |

> [!TIP]
> **Diseño de interfaces (*Flat Design*):** En los años 90, los íconos de computadora imitaban objetos reales con volumen y sombras (un disquete 3D para "Guardar"). Hoy predomina el **diseño plano (*flat design*)**: formas simples, líneas limpias y alto contraste que se leen rápido en pantallas pequeñas de celulares.

---

## 4.2. Niveles de Lectura Visual: Denotación y Connotación
Para leer críticamente una fotografía, un meme o una publicidad, el semiólogo Roland Barthes propuso distinguir dos niveles de lectura:

* **Nivel Denotativo (Lo objetivo / literal):** Es el inventario descriptivo de lo que aparece físicamente en la imagen, sin opinar ni interpretar. Dos personas distintas deberían coincidir en casi todo lo denotativo.
* **Nivel Connotativo (Lo subjetivo / cultural / ideológico):** Son las ideas, valores, prejuicios, emociones y mandatos que la imagen sugiere según nuestra cultura y experiencia.

### Ejemplo Paso a Paso: "Autopsia de una Publicidad"

![Ejemplo visual para analizar Denotación y Connotación: vehículo en la cima de una montaña al amanecer en ángulo contrapicado](assets/img/ejemplos/ejemplo-denotacion-connotacion.jpg)
Imaginemos una publicidad de zapatillas deportivas donde una joven salta sobre una terraza al atardecer con la frase *"No te detengas"*:

| Nivel Denotativo (Descripción objetiva) | Nivel Connotativo (Significados sugeridos) |
| :--- | :--- |
| • Una mujer joven en el aire, vestida con ropa deportiva y zapatillas blancas.<br>• Fondo de edificios iluminados con luz cálida de atardecer.<br>• Toma en ángulo contrapicado (desde abajo hacia arriba).<br>• Tipografía blanca en mayúsculas en el centro. | • **Libertad, energía y superación personal** (el salto y la altura).<br>• **Poder y protagonismo** (el ángulo contrapicado agranda la figura).<br>• **Mensaje implícito:** comprar ese producto te vuelve imparable y exitoso/a.<br>• **Lo que oculta:** el costo real del producto y las condiciones de fabricación. |

### El Poder del Epígrafe (Texto de Anclaje)
Una misma fotografía puede cambiar completamente de significado según el texto que la acompaña. Si a una foto de una plaza llena de gente le ponemos *"Multitud celebra el festival barrial"* o *"Caos y desborde en el centro"*, el texto **ancla** la interpretación del espectador.

---

## 4.3. Identidad Visual: Logotipo, Isotipo, Imagotipo e Isologo
En la vida diaria solemos llamar "logo" a cualquier marca, pero en diseño gráfico existen cuatro categorías técnicas precisas:

```
┌─────────────────┬──────────────────────────────────────────┬──────────────────────┐
│ TIPO            │ DEFINICIÓN TÉCNICA                       │ EJEMPLO RECONOCIDO   │
├─────────────────┼──────────────────────────────────────────┼──────────────────────┤
│ 1. LOGOTIPO     │ Construido exclusivamente con texto o    │ Google, Coca-Cola,   │
│                 │ tipografía legible (sin dibujo aparte).  │ SONY, Disney, Visa   │
├─────────────────┼──────────────────────────────────────────┼──────────────────────┤
│ 2. ISOTIPO      │ Es únicamente el dibujo o símbolo visual │ Manzana de Apple,    │
│                 │ sin ninguna letra ni palabra.            │ pipa Nike, Shell     │
├─────────────────┼──────────────────────────────────────────┼──────────────────────┤
│ 3. IMAGOTIPO    │ Texto y símbolo conviven juntos pero     │ Adidas, Lacoste,     │
│                 │ separados (pueden funcionar por separado)│ Spotify, Puma        │
├─────────────────┼──────────────────────────────────────────┼──────────────────────┤
│ 4. ISOLOGO      │ Texto y símbolo gráfico están fusionados │ Burger King, Ford,   │
│                 │ e integrados; no se pueden separar.      │ Starbucks, BMW, YPF  │
└─────────────────┴──────────────────────────────────────────┴──────────────────────┘
```

### 4 Reglas Prácticas para Diseñar tu Propia Marca Escolar
1. **Simplicidad:** Si tiene demasiados detalles diminutos, al achicarlo como foto de perfil se vuelve borroso.
2. **Legibilidad:** Elegí una tipografía clara que pueda leerse a distancia.
3. **Contraste y accesibilidad:** Un texto claro sobre fondo claro (o rojo sobre verde) dificulta la lectura, especialmente para personas con baja visión o daltonismo.
4. **Versatilidad:** Una buena marca debe funcionar tanto a color como en **blanco y negro** (por ejemplo, para fotocopias o sellos).

---

## 4.4. Retórica Publicitaria y Psicología del Color
La publicidad no solo informa que existe un producto: intenta **persuadirnos** apelando a figuras retóricas visuales y al impacto emocional del color.

### Principales Figuras Retóricas Visuales

![Ejemplo de metáfora visual y psicología del color verde: batería ecológica con forma de fruta fresca y hojas](assets/img/ejemplos/ejemplo-retorica-metafora.svg)
* **Metáfora Visual:** Sustituye un objeto por otro para trasladarle sus cualidades (*Ej.: un auto transformándose en guepardo para sugerir velocidad; una batería con forma de fruta fresca para sugerir energía natural*).
* **Hipérbole Visual:** Exageración extrema e imposible para llamar la atención (*Ej.: alguien mastica un chicle de menta y congela toda la ciudad*).
* **Metonimia:** Muestra una parte o un efecto para representar el todo (*Ej.: mostrar una gota de agua fría en un vaso en lugar de mostrar la fábrica de la bebida*).
* **Personificación:** Otorga gestos o conductas humanas a objetos o animales (*Ej.: un celular sonriendo o un detergente con músculos*).

### Psicología y Usos Culturales del Color

| Color | Asociaciones frecuentes | Sectores donde predomina | Cuidado / Matiz cultural |
| :--- | :--- | :--- | :--- |
| **Rojo** | Urgencia, energía, pasión, apetito, alerta | Comida rápida, ofertas, señales de peligro | En exceso puede resultar agresivo o agotador. |
| **Azul** | Confianza, calma, seguridad, tecnología | Bancos, salud, redes sociales, instituciones | Es el color más elegido para transmitir seriedad. |
| **Amarillo** | Optimismo, luz, atención, advertencia | Promociones, tránsito, marcas juveniles | Texto amarillo sobre fondo blanco casi no se lee. |
| **Verde** | Naturaleza, salud, ecología, permiso | Productos orgánicos, farmacias, reciclaje | Cuidado con el *greenwashing* (fingir ser ecológico solo por usar verde). |
| **Negro** | Elegancia, lujo, sobriedad, poder | Moda, tecnología premium, perfumería | Combinado con blanco ofrece el máximo contraste de lectura. |

---

## 4.5. Mitos Frecuentes y Guía de Repaso del Módulo 4

### Mitos que conviene desarmar
* *"Una fotografía siempre dice la verdad porque la sacó una cámara":* **Falso.** El recorte, el ángulo, el momento elegido, los filtros y el epígrafe construyen un punto de vista. Hoy además existen imágenes generadas por IA.
* *"Un color significa exactamente lo mismo en todo el mundo":* **Falso.** Las asociaciones son culturales (por ejemplo, en Occidente el luto se asocia al negro, mientras que en varios países de Asia se asocia al blanco).

### Preguntas de repaso para estudiar
1. Clasificá según Peirce (Índice, Ícono o Símbolo): a) el ícono de un sobre para abrir correo, b) el humo saliendo de una casa, c) el escudo de la EES N° 33.
2. Explicá la diferencia entre **denotación** y **connotación** usando el ejemplo de una foto que hayas visto hoy en redes.
3. ¿En qué se diferencia un **imagotipo** de un **isologo**? Da un ejemplo de cada uno.
4. ¿Por qué las cadenas de comida rápida suelen usar rojo y amarillo, mientras que los bancos prefieren el azul?
5. Inventá un ejemplo de **metáfora visual** y otro de **hipérbole visual** para una campaña escolar contra el derroche de agua.

---

# MÓDULO 5: Alfabetización en Medios Digitales de Comunicación y Colaboración

![Portada del Módulo 5: Medios Digitales de Comunicación y ESI](assets/img/modulos/modulo-5.jpg)

## 5.1. El Proceso de Comunicación: De Shannon y Weaver a las Redes
En 1948, los ingenieros **Claude Shannon y Warren Weaver** crearon el modelo matemático clásico de la comunicación para explicar cómo viajaban señales por líneas telefónicas:

$$\text{Emisor} \longrightarrow \text{Transmisor (Codificación)} \xrightarrow{\text{Canal con RUIDOS}} \text{Receptor (Decodificación)} \longrightarrow \text{Destino}$$

En la televisión o la radio tradicional, este esquema era mayormente **unidireccional** (uno habla, millones escuchan). En las redes digitales actuales, en cambio, la comunicación es **multidireccional e interactiva**: los receptores responden, comparten, remezclan y se convierten en emisores al instante.

### Los Ruidos en la Comunicación Digital
Llamamos **ruido** a cualquier interferencia que distorsiona o impide comprender un mensaje:

| Tipo de ruido | Definición | Ejemplos cotidianos en redes | Cómo reducirlo |
| :--- | :--- | :--- | :--- |
| **Ruido Técnico** | Falla física o tecnológica del canal o dispositivo. | Se corta el Wi-Fi, audio robótico en una videollamada, imagen pixelada, micrófono saturado. | Acercarse al router, usar cable, silenciar micrófonos cuando no se habla. |
| **Ruido Semántico** | Malentendido en el significado, tono o contexto del mensaje. | Escribir TODO EN MAYÚSCULAS (suena a grito), no captar una ironía en WhatsApp, usar abreviaturas confusas. | Releer antes de enviar, aclarar el tono, cuidar la redacción en espacios formales. |

> [!TIP]
> **Comunicación formal en la escuela:** Cuando enviás un correo electrónico a un docente o a la Dirección, incluí siempre un **Asunto claro** (ej. *"Entrega TP2 — Apellido Nombre 4°1°"*), un saludo inicial, el cuerpo del mensaje bien redactado y tu firma con nombre, apellido y curso.

---

## 5.2. Algoritmos de Recomendación, Economía de la Atención y Burbujas
Las plataformas digitales compiten por un recurso limitado: **tu tiempo y tu atención** (eso se llama *economía de la atención*). Para lograr que no cierres la aplicación utilizan **algoritmos de recomendación**:

* **¿Qué miden?** Cada pausa de medio segundo en un video, cada búsqueda, cada comentario, cada "Me gusta" y a qué hora te conectás.
* **Cámara de Eco y Burbuja de Filtro:** Si el algoritmo detecta que te indigna un tema o te gusta cierto estilo, te mostrará miles de publicaciones parecidas que confirman lo que ya pensás. Así quedás encerrado en una **burbuja** donde parece que "todo el mundo piensa igual" y se alimenta la polarización.
* **¿Cómo romper la burbuja?** Buscando activamente fuentes diversas, desactivando la reproducción automática y recordando que tu *feed* no es un espejo neutral del mundo.

---

## 5.3. ESI en Entornos Digitales: Cuerpos, Filtros y Vínculos
La **Educación Sexual Integral (Ley Nacional 26.150 y Ley Provincial 14.744)** garantiza el derecho a reflexionar sobre el cuidado del cuerpo, la afectividad, la igualdad de género y la convivencia respetuosa, también en los espacios digitales.

* **Violencia Estética y Filtros de Belleza:** Los filtros automáticos de redes sociales aclaran la piel, afinan rasgos, borran marcas naturales y modifican la silueta corporal. Esta exposición permanente a cuerpos editados refuerza **mandatos estéticos irreales** (tanto hacia mujeres como hacia varones) que pueden generar angustia, comparación constante y malestar con el propio cuerpo.
* **La trampa de los "likes":** Medir la propia valía personal por la cantidad de reacciones o seguidores vuelve frágil la autoestima. **Recordá:** en redes la mayoría muestra una vidriera editada, nunca sus momentos difíciles.
* **Consentimiento Digital:** Sacar, pedir o compartir una foto de otra persona requiere siempre **consentimiento libre y explícito**. Reenviar una imagen privada sin permiso es una forma de violencia digital.

---

## 5.4. Prevención del Grooming: La Ley Nacional 27.590 "Mica Ortega"
El **Grooming** es un delito penal grave (Art. 131 del Código Penal Argentino) y la **Ley 27.590 ("Mica Ortega")** impulsa campañas y políticas de prevención en todo el país.

Es fundamental diferenciar tres situaciones que a menudo se confunden:

| Situación | Qué es | Implicancia legal / ética |
| :--- | :--- | :--- |
| **Sexting consentido** | Intercambio privado de contenido íntimo entre personas pares que acuerdan hacerlo. | Práctica privada; implica riesgos de privacidad si el material se filtra. |
| **Difusión no consentida de material íntimo** | Compartir, reenviar o publicar fotos/videos íntimos de otra persona sin su permiso (incluso si originalmente fueron enviados con confianza). | Violación grave de la privacidad y violencia digital (Ley Olimpia 27.736). La culpa **nunca** es de quien envió la foto, sino de quien la difundió. |
| **Grooming (Art. 131 C.P.)** | Un **adulto** contacta a un niño, niña o adolescente por redes, chats o videojuegos (muchas veces con perfil falso) para manipularlo, extorsionarlo o vulnerar su integridad sexual. | **Delito penal grave** penado con prisión. |

### Protocolo de 4 Pasos ante una Sospecha o Situación de Grooming
1. **No culparse ni callarse:** La responsabilidad es 100% del agresor adulto.
2. **No borrar las pruebas:** No eliminar chats, audios, perfiles, nombres de usuario ni capturas de pantalla (son evidencia clave para la justicia).
3. **Cortar el contacto y pedir ayuda:** Avisar inmediatamente a un adulto de confianza, familia, docentes o al Equipo de Orientación Escolar (EOE).
4. **Canales oficiales gratuitos y confidenciales en Argentina:**
   * **Línea 102:** Derechos de Niñas, Niños y Adolescentes (24 horas).
   * **Línea 137:** Víctimas de Violencia Familiar y Sexual (24 horas).

---

## 5.5. Periodismo Digital, Infodemia y Desarmado de *Fake News*

![Ilustración de verificación informativa (Fact-Checking) frente a la infodemia y noticias falsas](assets/img/manual/fact-checking.jpg)
Llamamos **infodemia** a la sobreabundancia de información falsa o engañosa que circula rápidamente durante crisis o eventos masivos. Las **fake news** (noticias falsas fabricadas intencionadamente para engañar, manipular votos o ganar dinero con clics) se propagan hasta seis veces más rápido que las noticias verificadas porque apelan a emociones fuertes: **miedo, bronca o indignación**.

### Guía de 5 Pasos para Verificar Información (*Fact-Checking*)
1. **Revisá quién firma y qué medio publica:** ¿Es un medio periodístico identificable o una página anónima con errores de ortografía y publicidad invasiva?
2. **Chequeá la fecha y el lugar:** Un truco clásico es reciclar una foto o noticia de hace 8 años (o de otro país) como si estuviera ocurriendo hoy en tu barrio.
3. **Leé más allá del titular (*Clickbait*):** Muchos titulares sensacionalistas buscan que hagas clic o compartas sin leer el cuerpo de la nota, que a veces dice lo contrario.
4. **Aplicá búsqueda inversa de imágenes y contraste:** Buscá el hecho en al menos dos medios distintos o usá buscadores de verificación (como *Chequeado*).
5. **Regla de oro:** **Si dudás, no reenvíes.** Cortar la cadena en un grupo de WhatsApp es un acto concreto de ciudadanía digital.

---

## 5.6. Mitos Frecuentes y Guía de Repaso del Módulo 5

### Mitos que conviene desarmar
* *"A mí nunca me pasaría caer en un engaño o perfil falso porque me doy cuenta":* **Falso.** Quienes cometen grooming o estafas usan técnicas de ingeniería social muy elaboradas; la prevención no depende de "ser vivo", sino de conocer las señales y pedir ayuda a tiempo.
* *"Si me lo mandó un familiar o amigo por WhatsApp, seguro es verdad":* **Falso.** La mayoría de las noticias falsas las reenvían personas bien intencionadas que tampoco verificaron la fuente.

### Preguntas de repaso para estudiar
1. Explicá la diferencia entre un **ruido técnico** y un **ruido semántico** con un ejemplo de cada uno.
2. ¿Qué es una **burbuja de filtro** y por qué a los algoritmos de redes les conviene mantenerte en pantalla el mayor tiempo posible?
3. ¿Cómo se relacionan los filtros de belleza en redes con la **violencia estética** trabajada en ESI?
4. Explicá por qué en una situación de grooming **nunca hay que borrar los chats** y mencioná las dos líneas telefónicas gratuitas de ayuda en Argentina.
5. Enumerá los **5 pasos de fact-checking** para verificar una noticia sospechosa.

---

# MÓDULO 6: Alfabetización Multimedia

![Portada del Módulo 6: Alfabetización Multimedia](assets/img/modulos/modulo-6.jpg)

## 6.1. ¿Qué es el Lenguaje Multimedia y cómo se Comprimen los Archivos?
El **lenguaje multimedia** integra de forma coordinada distintos medios expresivos: **texto, imagen fija, sonido, animación y video**. Cuando además permite que el usuario elija recorridos interactivos mediante enlaces o botones, hablamos de **hipermedia** (por ejemplo, un sitio web educativo, un videojuego o una revista digital interactiva).

### Formatos Digitales y Compresión (*Lossy* vs. *Lossless*)
Un minuto de video o audio sin comprimir ocupa cientos de megabytes. Para almacenarlos y compartirlos por Internet se aplican **algoritmos de compresión**:

* **Compresión con Pérdida (*Lossy*):** Descarta detalles que el ojo o el oído humano casi no perciben. Logra archivos muy livianos, aunque al editar y volver a guardar muchas veces se pierde calidad.
* **Compresión sin Pérdida (*Lossless*):** Reduce el peso reorganizando los datos repetidos sin descartar ni un solo bit de información original.

| Medio | Formato | Tipo de compresión | Cuándo conviene elegirlo |
| :--- | :---: | :---: | :--- |
| **Imagen** | **JPG / JPEG** | Con pérdida | Fotografías con muchos colores y degradados que necesitan pesar poco. |
| **Imagen** | **PNG** | Sin pérdida | Logos, gráficos con texto nítido o imágenes que requieren **fondo transparente**. |
| **Imagen** | **SVG** | Vectorial (fórmulas) | Íconos e ilustraciones que deben agrandarse a cualquier tamaño sin pixelarse nunca. |
| **Audio** | **MP3 / OGG** | Con pérdida | Podcasts, música para compartir por celular o web (archivos livianos). |
| **Audio** | **WAV / FLAC** | Sin pérdida | Grabaciones de estudio o pistas maestras antes de editar. |
| **Video** | **MP4 (H.264)** | Con pérdida | Estándar universal compatible con celulares, netbooks, televisores y redes. |

---

## 6.2. El Sonido Digital y la Producción de Micro-Podcasts

![Ilustración de taller escolar de producción multimedia: micro-podcast, edición y storyboard](assets/img/manual/produccion-multimedia.jpg)
En el mundo físico, el sonido es una **onda analógica continua** que viaja por el aire. Para que una computadora pueda guardarlo en ceros y unos, atraviesa dos procesos:

1. **Muestreo (*Sampling*):** Se toman miles de "fotos" (mediciones) de la altura de la onda por segundo. Se mide en **Hertz (Hz)**. A mayor frecuencia de muestreo (por ejemplo, $44.100 \text{ Hz}$ en calidad CD), más fiel es el sonido, pero más pesa el archivo.
2. **Cuantificación:** A cada muestra se le asigna un número binario (profundidad en **bits**, por ejemplo 16 bits).

### Los 4 Elementos del Lenguaje Sonoro / Radiofónico
* **Palabra (Locución):** Transmite ideas y emociones a través de la voz, el ritmo y la entonación.
* **Música:** Crea clima emocional, separa bloques (*cortinas*) o acompaña en segundo plano.
* **Efectos de Sonido (*Foley*):** Recrean ambientes y acciones (pasos, lluvia, timbre escolar, notificación de celular).
* **Silencio:** Recurso expresivo fundamental para dar pausa, suspenso o énfasis a una frase importante.

### Modelo de Guion Técnico-Literario a Dos Columnas
Antes de grabar un micro-podcast escolar (como en la **Jornada Educar en Igualdad**), siempre se escribe un guion organizado en dos columnas:

| OPERADOR TÉCNICO (Música, efectos y planos) | LOCUCIÓN (Voces, textos y tonos) |
| :--- | :--- |
| *00:00 — Entra cortina musical rítmica en Primer Plano (3 seg).* | *(Silencio)* |
| *00:03 — Baja música a fondo (Segundo Plano).* | **VOZ 1 (tono entusiasta):** ¡Bienvenidos a Radio EES 33! Hoy hablamos sobre vínculos saludables en redes sociales. |
| *00:12 — Efecto de sonido: notificación de mensaje.* | **VOZ 2 (tono reflexivo):** ¿Alguna vez recibiste un comentario agresivo en un grupo y nadie dijo nada? |
| *00:20 — Sube cortina y cierra con fade-out (desvanecimiento).* | **VOZ 1:** Cuidar la palabra también es cuidar a tus pares. |

---

## 6.3. Lenguaje Audiovisual: Planos, Ángulos y Storyboard
En cine y video, **dónde colocamos la cámara** comunica tanto como lo que dicen los personajes.

### Escala de Planos Cinematográficos
```
┌─────────────────────────────────┬──────────────────────────────────────────────┐
│ PLANO CINEMATOGRÁFICO           │ DESCRIPCIÓN Y EFECTO NARRATIVO               │
├─────────────────────────────────┼──────────────────────────────────────────────┤
│ Gran Plano General (GPG)        │ Muestra el paisaje entero; las personas se   │
│                                 │ ven pequeñas. Ubica dónde ocurre la historia.│
├─────────────────────────────────┼──────────────────────────────────────────────┤
│ Plano General (PG)              │ Muestra a la persona de cuerpo entero y su   │
│                                 │ relación con el espacio inmediato.           │
├─────────────────────────────────┼──────────────────────────────────────────────┤
│ Plano Americano (PA)            │ Corta desde las rodillas hacia arriba.       │
│                                 │ Permite ver gestos y acción corporal.        │
├─────────────────────────────────┼──────────────────────────────────────────────┤
│ Plano Medio (PM)                │ Corta por la cintura. Ideal para diálogos,   │
│                                 │ entrevistas y noticieros.                    │
├─────────────────────────────────┼──────────────────────────────────────────────┤
│ Primer Plano (PP)               │ Encuadra rostro y hombros. Transmite máxima  │
│                                 │ cercanía emocional y expresiones faciales.   │
├─────────────────────────────────┼──────────────────────────────────────────────┤
│ Plano Detalle (PD)              │ Enfoca un objeto o parte diminuta (una mano, │
│                                 │ un ojo, la pantalla de un celular).          │
└─────────────────────────────────┴──────────────────────────────────────────────┘
```

### Ángulos de Cámara y su Efecto Psicológico
* **Ángulo Normal (a la altura de los ojos):** Transmite igualdad, naturalidad y objetividad.
* **Ángulo Picado (cámara mirando desde arriba hacia abajo):** Achica al personaje; sugiere vulnerabilidad, soledad o debilidad.
* **Ángulo Contrapicado (cámara mirando desde abajo hacia arriba):** Agranda al personaje; transmite poder, heroísmo o amenaza.
* **Ángulo Cenital (desde arriba a 90°):** Vista de pájaro o mapa, muy usado en tutoriales de mesa o escenas urbanas.

### El Storyboard (Guion Gráfico)
Es una secuencia de viñetas (como una historieta) que se dibuja **antes de grabar**. Cada cuadro incluye: un boceto simple de la escena, el **tipo de plano** (PG, PM, PP, PD), el **ángulo o movimiento de cámara** (fija, panorámica, *traveling*) y el **texto/sonido** correspondiente.

---

## 6.4. Etapas de la Producción Audiovisual y el Poder del Montaje
Todo proyecto multimedia profesional o escolar atraviesa tres etapas ordenadas:

1. **Preproducción (Planificación):** Idea, investigación, guion técnico, storyboard, reparto de roles y búsqueda de locaciones. *Es la etapa que evita improvisar y perder tiempo.*
2. **Producción (Rodaje / Grabación):** Captura de fotos, videos y pistas de audio cuidando la luz y el sonido ambiente.
3. **Posproducción (Edición y Montaje):** Selección de tomas, cortes, ordenamiento narrativo, corrección de color, música, **subtítulos para accesibilidad** y exportación (*render*).

> [!NOTE]
> **El Efecto Kuleshov:** En la década de 1920, el cineasta Lev Kuleshov mostró al público el mismo rostro inexpresivo de un actor intercalado con tres imágenes distintas: un plato de sopa, un ataúd y una niña jugando. Los espectadores juraron que el actor actuaba con hambre, tristeza y ternura, aunque era exactamente la misma toma. Eso demostró que **el montaje construye significados nuevos según el orden en que pegamos las imágenes**.

---

## 6.5. Mitos Frecuentes y Guía de Repaso del Módulo 6

### Mitos que conviene desarmar
* *"Para hacer un buen video necesito la cámara más cara":* **Falso.** Una historia bien guionada, con buen encuadre, iluminación natural (luz de frente, nunca a contraluz) y audio claro vale mucho más que un equipo costoso usado sin planificación.
* *"Subtitular un video es solo para idiomas extranjeros":* **Falso.** Los subtítulos son una herramienta básica de **accesibilidad** para personas sordas o hipoacúsicas, y además permiten ver contenidos en espacios ruidosos o sin volumen.

### Preguntas de repaso para estudiar
1. Si diseñás el logo de la escuela y necesitás pegarlo sobre fondos de distintos colores sin recuadro blanco, ¿elegirías **JPG** o **PNG/SVG**? Justificá.
2. Explicá brevemente qué hacen el **muestreo** y la **cuantificación** al digitalizar un sonido.
3. ¿Qué diferencia hay entre la columna izquierda y la columna derecha en un **guion sonoro a dos columnas**?
4. ¿Qué plano y qué ángulo elegirías para transmitir que un personaje se siente intimidado o vulnerable?
5. Explicá con tus palabras el **Efecto Kuleshov** y por qué el montaje no es un proceso neutral.

---

# MÓDULO 7: Alfabetización en Ciudadanía Digital

![Portada del Módulo 7: Ciudadanía Digital e Inteligencia Artificial](assets/img/modulos/modulo-7.jpg)

## 7.1. Identidad Digital, Huella Digital y Privacidad
Ser **ciudadano digital** significa ejercer derechos, cumplir responsabilidades y cuidarse (y cuidar a otros) en los entornos conectados. Cada acción en Internet construye tu **identidad digital** y deja un rastro difícil de borrar llamado **Huella Digital**:

| Tipo de Huella | Cómo se genera | Ejemplos concretos | Riesgo si no se gestiona |
| :--- | :--- | :--- | :--- |
| **Huella Activa** | Datos que publicás o compartís voluntariamente. | Fotos, historias, comentarios, formularios, reseñas, mensajes en foros. | Exposición permanente que puede afectar tu reputación futura (estudios, trabajo, vínculos). |
| **Huella Pasiva** | Datos que los sistemas recopilan automáticamente sin aviso directo. | Ubicación GPS, dirección IP, modelo de celular, tiempo que mirás cada video, cookies de rastreo. | Perfilado comercial masivo, manipulación publicitaria o filtración de rutinas diarias. |

### Checklist Rápido de Higiene y Seguridad Digital
* **Contraseñas seguras:** Usá frases largas (12 o más caracteres) combinando palabras inesperadas, números y símbolos. Nunca repitas la misma clave en el correo, las redes y el banco.
* **Verificación en dos pasos (2FA):** Activá el segundo factor en WhatsApp, correo y redes para impedir robos de cuenta aunque alguien adivine tu clave.
* **Auditoría de permisos:** Revisá en los ajustes de tu celular qué aplicaciones tienen permiso para usar cámara, micrófono o ubicación cuando no lo necesitan.

---

## 7.2. Marco Legal Argentino: Habeas Data y Delitos Informáticos
En Argentina, Internet no es "tierra de nadie": rigen leyes nacionales que protegen tus datos y sancionan los ciberdelitos.

### 1. Ley Nacional 25.326 — Protección de Datos Personales (*Habeas Data*)
Reconoce que **tus datos personales te pertenecen**. Garantiza los derechos conocidos como **ARCO**:
* **Acceso:** Saber qué datos tuyos tiene una empresa, banco u organismo y cómo los obtuvo.
* **Rectificación:** Exigir que corrijan datos erróneos o desactualizados.
* **Cancelación / Supresión:** Pedir el borrado cuando los datos ya no son necesarios o se obtuvieron sin permiso.
* **Oposición:** Negarte a que usen tus datos para fines publicitarios (por ejemplo, el *Registro Nacional No Llame*).
* *Organismo de control en Argentina:* **AAIP** (Agencia de Acceso a la Información Pública).

### 2. Ley Nacional 26.388 — Delitos Informáticos
Incorporó al Código Penal argentino sanciones contra:
* **Acceso ilegítimo a sistemas o cuentas:** Entrar a un correo, red social o cuenta bancaria ajena sin autorización.
* **Daño informático:** Borrar archivos ajenos, bloquear sistemas o distribuir malware/ransomware.
* **Estafas informáticas y *Phishing*:** Engañar a una persona haciéndose pasar por un banco, billetera virtual (Mercado Pago, Cuenta DNI), ANSES o correo para robar claves, códigos de verificación o dinero.

> [!WARNING]
> **Señales clásicas de una ciberestafa (*Phishing*):**
> 1. **Urgencia artificial:** *"Tu cuenta será suspendida en 2 horas, ingresá ya"*.
> 2. **Enlaces sospechosos:** Direcciones que imitan una marca real con errores (`mercad0pago-seguro.xyz`).
> 3. **Pedido de códigos o claves:** Ningún banco, soporte ni familiar serio te pide el código de 6 dígitos de WhatsApp ni tu clave bancaria.

---

## 7.3. Propiedad Intelectual: Copyright vs. Creative Commons
Cada obra original (un texto, una fotografía, una canción, un código o un dibujo) está protegida por la **Ley 11.723 de Propiedad Intelectual**. Sin embargo, los autores pueden elegir distintos modelos de licencias:

```
            [COPYRIGHT ©]                              [CREATIVE COMMONS (CC)]
     Todos los derechos reservados                Algunos derechos reservados (libre)
   No se puede copiar, modificar ni            El autor autoriza compartir o reutilizar
   compartir sin permiso previo/pago.          su obra respetando cláusulas claras.
```

### Las 4 Cláusulas de Creative Commons
| Sigla | Nombre | Qué exige o permite |
| :---: | :--- | :--- |
| **BY** | **Atribución** | Obligatorio reconocer y citar siempre al autor original (presente en todas las licencias CC). |
| **NC** | **No Comercial** | Permite usar y compartir la obra, pero prohíbe ganar dinero con ella. |
| **ND** | **Sin Obras Derivadas** | Se puede compartir tal cual está, sin recortarla, editarla ni remezclarla. |
| **SA** | **Compartir Igual** | Si creás una obra derivada a partir de esta, debés publicarla bajo la misma licencia libre. |

> [!TIP]
> **¿Dónde conseguir imágenes y audios legales para tus trabajos escolares?**  
> En repositorios abiertos con licencias libres como **Wikimedia Commons**, **Pixabay**, **Unsplash** o **Freesound**, citando siempre el autor y la licencia (por ejemplo: *CC BY-NC-SA 4.0*, la misma licencia de esta plataforma escolar).

---

## 7.4. Inteligencia Artificial Generativa: Funcionamiento y Dilemas Éticos

![Ilustración de uso crítico y ético de la Inteligencia Artificial y Ciudadanía Digital](assets/img/manual/ia-ciudadania.jpg)
Herramientas como **ChatGPT, Gemini o generadores de imágenes** se basan en **Modelos de Lenguaje Masivos (LLM)** y redes neuronales entrenadas con enormes volúmenes de textos e imágenes de Internet.

### ¿Cómo funciona realmente un LLM?
Una IA generativa **no comprende el mundo ni tiene conciencia o sentimientos**. Funciona como un sistema estadístico avanzado de predicción: dado un texto de entrada (*prompt*), calcula matemáticamente qué fragmento de palabra (*token*) es más probable que continúe de forma coherente.

### Cuatro Desafíos Críticos que Debemos Conocer
1. **Alucinaciones:** Como prioriza sonar convincente por probabilidad estadística, puede inventar fechas, leyes, citas bibliográficas o hechos falsos con total seguridad. **Regla obligatoria:** verificar siempre con fuentes reales.
2. **Sesgos Algorítmicos:** Si los datos con los que fue entrenada contienen estereotipos de género, racismo o desigualdades sociales, el modelo tiende a reproducirlos (por ejemplo, generar siempre imágenes de varones al pedir "gerente" y mujeres al pedir "enfermera").
3. **Deepfakes y Contenidos Sintéticos:** Hoy es posible clonar voces y fabricar videos falsos muy realistas. Esto exige multiplicar la verificación y la ética (usar un deepfake para dañar o humillar a alguien es una vulneración grave de derechos).
4. **Uso Crítico vs. Delegación Total:** Pedirle a la IA que "haga la tarea por vos" te priva de aprender a pensar y escribir. Usarla como **tutora** (para pedir ejemplos, revisar claridad, debatir argumentos o verificar tu propio borrador) potencia tus capacidades sin reemplazar tu criterio.

---

## 7.5. Mitos Frecuentes y Guía de Repaso del Módulo 7

### Mitos que conviene desarmar
* *"Si algo está publicado en Google Imágenes, es gratis y lo puedo usar como mío":* **Falso.** Que sea visible públicamente no significa que esté libre de derechos de autor; hay que revisar su licencia y citar la fuente.
* *"La Inteligencia Artificial es objetiva porque es matemática":* **Falso.** Las matemáticas se entrenan con datos humanos históricos que traen sesgos y decisiones de las empresas que diseñan esos modelos.

### Preguntas de repaso para estudiar
1. Diferenciá **huella digital activa** de **huella digital pasiva** dando dos ejemplos propios de cada una.
2. ¿Qué derechos protege la **Ley 25.326 (Habeas Data)** y qué delitos sanciona la **Ley 26.388**?
3. Mencioná tres señales concretas que te permiten detectar un intento de **phishing** por WhatsApp o correo electrónico.
4. Explicá qué significa la licencia **CC BY-NC-SA** y en qué se diferencia del **Copyright ©**.
5. ¿Por qué un modelo de lenguaje (LLM) puede producir **alucinaciones** y cuál es la mejor forma de usar la IA para estudiar?

---

# GLOSARIO TERMINOLÓGICO DE LA A a la Z

* **ALU (Unidad Aritmético-Lógica):** Componente de la CPU que ejecuta operaciones matemáticas y comparaciones lógicas.
* **Ancho de Banda:** Capacidad máxima de datos que pueden transmitirse por un canal de comunicación en un tiempo determinado (medido en bits por segundo: Mbps / Gbps).
* **ASCII (American Standard Code for Information Interchange):** Código universal que asigna un número binario de 8 bits a cada letra y carácter del teclado.
* **Bit (Binary Digit):** Unidad mínima de información digital. Solo puede valer $0$ o $1$.
* **Byte:** Conjunto de 8 bits. Equivale a un carácter o letra en la memoria.
* **Cloud Computing (Computación en la Nube):** Servicio que permite almacenar archivos y ejecutar programas en servidores remotos distribuidos por Internet.
* **Conmutación de Paquetes:** Método de transmisión de Internet que divide un archivo grande en paquetes pequeños que viajan por rutas independientes.
* **Denotación:** Lectura objetiva y descriptiva de lo que aparece físicamente en una imagen.
* **Connotación:** Significados culturales, simbólicos y emocionales que sugiere una imagen.
* **DNS (Domain Name System):** Sistema que traduce nombres de sitios web legibles (como `google.com`) a direcciones IP numéricas.
* **Ethernet:** Estándar de conexión de redes de computadoras cableadas mediante conectores RJ-45.
* **Fake News:** Noticias falsas fabricadas intencionadamente para manipular la opinión pública o generar clics comerciales.
* **Grooming:** Delito penal cometido por un adulto que acosa a un menor a través de medios digitales con fines sexuales.
* **Habeas Data:** Acción judicial que protege el derecho ciudadano a conocer, corregir o borrar sus datos personales en bases de datos.
* **Hipertexto:** Texto digital no lineal que contiene hipervínculos hacia otros documentos.
* **HTML:** Lenguaje de marcado con el que se estructura el contenido de las páginas web.
* **Isologo:** Marca gráfica donde el texto y el símbolo forman una sola pieza indivisible.
* **Isotipo:** Símbolo gráfico de una marca que funciona sin necesidad de palabras ni texto.
* **LAN (Local Area Network):** Red de computadoras de alcance local (una casa, escuela u oficina).
* **Open Source / Código Abierto:** Software cuyo código fuente está publicado para que cualquiera pueda estudiarlo, modificarlo y compartirlo.
* **Phishing:** Técnica de estafa digital donde un atacante suplanta la identidad de una empresa para robar datos bancarios o contraseñas.
* **Protocolo:** Conjunto de reglas y normas que permiten a dos o más dispositivos comunicarse entre sí.
* **Prosumidor:** Usuario que simultáneamente consume y produce contenidos en la web.
* **RAM:** Memoria de acceso aleatorio, rápida y volátil, donde se ejecutan los programas activos.
* **Router:** Dispositivo de red que interconecta redes y dirige los paquetes de datos por el camino más eficiente.
* **Sexting:** Intercambio consentido de mensajes o imágenes con contenido íntimo entre personas.
* **TCP/IP:** Familia de protocolos fundamentales que gobierna la comunicación y el enrutamiento de datos en Internet.
* **Unplugged (Desenchufado):** Metodología didáctica para enseñar conceptos profundos de computación sin necesidad de pantallas ni electricidad.
* **URL:** Dirección web única y completa que localiza un documento en la red.
* **Von Neumann:** Arquitectura de computadoras que divide el sistema en CPU, Memoria y Periféricos de E/S.
* **WAN:** Red de computadoras de alcance geográfico amplio (global).
