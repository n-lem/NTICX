# MANUAL DEL ESTUDIANTE DE NTICx - EES N° 33 (José C. Paz)
**Docente:** Nahuel Lemos | **4° Año Secundaria** | **Ciclo Lectivo 2026**  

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
