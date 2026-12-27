# MANUAL DEL ESTUDIANTE DE NTICx - EES N° 33 (José C. Paz)
**Docente:** Nahuel Lemos | **4° Año Secundaria** | **Ciclo Lectivo 2026**  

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
