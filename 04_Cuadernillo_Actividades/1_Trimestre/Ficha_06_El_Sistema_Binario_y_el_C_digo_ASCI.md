# ESCUELA DE EDUCACIÓN SECUNDARIA N° 33 “16 DE SEPTIEMBRE”
**Materia:** NTICx (4° 1°) | **Docente:** Nahuel Lemos | **Ciclo Lectivo:** 2026  
**Estudiante:** __________________________________________________ | **Fecha:** ____/____/2026  

---

## FICHA DE ACTIVIDADES N° 6 | El Sistema Binario y la Codificación de Caracteres (ASCII)
* **Módulo 1:** Alfabetización Informática-Computacional | **Clase:** 6 | **Duración:** 120 min
* **Objetivo:** Comprender por qué las computadoras representan toda la información en sistema binario ($0$ y $1$), convertir números con tarjetas desenchufadas y codificar/decodificar mensajes en código ASCII.

---

### BLOQUE 1 · Disparador Inicial (15 min)
Imaginá una linterna o un interruptor de luz en la pared: solo tiene dos estados posibles: **Prendido (1)** o **Apagado (0)**.
1. ¿Cómo podrías ponerte de acuerdo con un amigo al otro lado de la calle para transmitirle un número o la palabra `"HOLA"` usando únicamente prendidos y apagados?
2. ¿Por qué las computadoras usan base 2 (binario) en vez de base 10 (decimal) como los humanos?

---

### BLOQUE 2 · Práctica Guiada en Carpeta: El Juego de los Puntos (45 min)
Cada bit representa una tarjeta de cartulina con potencias de 2 (**boca arriba = 1**, **boca abajo = 0**):

| Tarjeta 5 ($2^4$) | Tarjeta 4 ($2^3$) | Tarjeta 3 ($2^2$) | Tarjeta 2 ($2^1$) | Tarjeta 1 ($2^0$) |
| :---: | :---: | :---: | :---: | :---: |
| **16 puntos** | **8 puntos** | **4 puntos** | **2 puntos** | **1 punto** |

*Ejemplo:* Número **9** = tarjeta de 8 + tarjeta de 1 $\longrightarrow$ `0 1 0 0 1`.

#### 1. Conversión Decimal → Binario (5 bits)
* Número **5:** Tarjetas prendidas (___ + ___) $\longrightarrow$ Código binario: `_ _ _ _ _`
* Número **13:** Tarjetas prendidas (___ + ___ + ___) $\longrightarrow$ Código binario: `_ _ _ _ _`
* Número **22:** Tarjetas prendidas (___ + ___ + ___) $\longrightarrow$ Código binario: `_ _ _ _ _`
* Número **31:** Tarjetas prendidas (todas) $\longrightarrow$ Código binario: `_ _ _ _ _`

#### 2. Conversión Inversa: Binario → Decimal
* `0 0 1 1 0` = ________ | `1 0 0 0 1` = ________ | `1 1 0 1 0` = ________

---

### BLOQUE 3 · Desafío de Taller: Criptograma y Mensajes en Código ASCII (45 min)
En computación, cada tecla tiene un número decimal estándar (**ASCII**) que se transmite como **1 Byte (8 bits)**.

**Fragmento de tabla ASCII (Mayúsculas):**  
`A=65` | `B=66` | `C=67` | `D=68` | `E=69` | `F=70` | `G=71` | `H=72` | `I=73` | `J=74` | `K=75` | `L=76` | `M=77` | `N=78` | `O=79` | `P=80` | `R=82` | `S=83` | `T=84` | `U=85`

1. **Caso guiado ("CASA"):**
   * `C = 67` (`01000011`) · `A = 65` (`01000001`) · `S = 83` (`01010011`) · `A = 65` (`01000001`).
   * *¿Cuántos bits y cuántos Bytes ocupa la palabra "CASA"?* $4 \times 8 = $ ____ bits = ____ Bytes.
2. **Tu nombre en binario (4 primeras letras):**
   * Letra 1: ____ $\longrightarrow$ ASCII: ____ $\longrightarrow$ Binario (8 bits): `_ _ _ _ _ _ _ _`
   * Letra 2: ____ $\longrightarrow$ ASCII: ____ $\longrightarrow$ Binario (8 bits): `_ _ _ _ _ _ _ _`
   * Letra 3: ____ $\longrightarrow$ ASCII: ____ $\longrightarrow$ Binario (8 bits): `_ _ _ _ _ _ _ _`
   * Letra 4: ____ $\longrightarrow$ ASCII: ____ $\longrightarrow$ Binario (8 bits): `_ _ _ _ _ _ _ _`
3. **Intercambio en parejas:** Escribí una palabra secreta de 3 letras solo en binario de 8 bits e intercambiala con tu compañero de banco para que la descifre.

---

### BLOQUE 4 · Ticket de Salida / Cierre (15 min)
1. ¿Cuál es el número decimal más grande que se puede representar con **5 bits**? ¿Y qué necesitarías para representar el número **32**?
2. Explicá en 2 renglones por qué un archivo de texto con 100 letras pesa aproximadamente 100 Bytes.

---

### EXPANSIÓN DIGITAL (Vía B) Y PRÁCTICA INTERACTIVA
* **Laboratorio:** En el Bloc de Notas, mantené presionado `ALT` + `64` en el teclado numérico para ver `@` (probá también `ALT + 164` para `ñ`). Usá la calculadora en modo Programador.
* **En la plataforma:** Practicá conversiones y descifrá mensajes en **Actividades Interactivas → Módulo 1: Conversor binario y ASCII**.
