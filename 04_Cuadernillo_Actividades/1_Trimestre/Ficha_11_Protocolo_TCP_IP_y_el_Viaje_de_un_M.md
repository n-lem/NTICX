# ESCUELA DE EDUCACIÓN SECUNDARIA N° 33 “16 DE SEPTIEMBRE”
**Materia:** NTICx (4° 1°) | **Docente:** Nahuel Lemos | **Ciclo Lectivo:** 2026  
**Estudiante:** __________________________________________________ | **Fecha:** ____/____/2026  

---

## FICHA DE ACTIVIDADES N° 11 | Protocolo TCP/IP y el Viaje de un Mensaje en Internet
* **Módulo 2:** Alfabetización en Redes Digitales de Información | **Clase:** 11 | **Duración:** 120 min
* **Objetivo:** Comprender la conmutación de paquetes, el funcionamiento conjunto del protocolo TCP/IP, el enrutamiento mediante *routers* y el rol traductor del sistema DNS.

---

### BLOQUE 1 · Disparador Inicial (15 min)
> *“Querés mandar una novela de 100 páginas por correo postal, pero el buzón solo acepta sobres finitos de 1 página. ¿Cómo hacés para enviarla entera y asegurarte de que quien la recibe pueda armarla en el orden exacto sin perder ninguna hoja?”*

Anotá tu estrategia en 3 pasos antes de conocer cómo lo resuelve Internet.

---

### BLOQUE 2 · Práctica Guiada en Carpeta (45 min)

#### 1. Anatomía de un Paquete de Datos
Al enviar una foto de $10\text{ MB}$, Internet la divide en miles de **paquetes**. Completá qué función cumple cada campo de la etiqueta del paquete:
* **IP de Origen** (ej. `192.168.1.15`): ____________________________________________________
* **IP de Destino** (ej. `181.45.22.90`): ___________________________________________________
* **Número de secuencia** (ej. `Paquete 2 de 4`): ___________________________________________
* **Carga útil (*Payload*)**: _______________________________________________________________
* **Verificación de errores (*Checksum*)**: _________________________________________________

#### 2. ¿Quién Hace Qué? (IP vs. TCP vs. Router vs. DNS)
Uní cada concepto escribiendo la sigla correspondiente (`IP`, `TCP`, `Router`, `DNS`):
* `[ ________ ]` Traduce un nombre legible (`abc.gob.ar`) a una dirección numérica.
* `[ ________ ]` Divide el archivo en paquetes, reordena al llegar y pide reenvío si se pierde uno.
* `[ ________ ]` Asigna la dirección única de origen y destino a cada paquete en la red.
* `[ ________ ]` Lee el destino de cada paquete y decide por qué ruta menos congestionada enviarlo.

---

### BLOQUE 3 · Desafío de Taller: Simulación de Paquetes en el Aula (Sadosky Unplugged) (45 min)
En grupos de 6 (1 Emisor, 1 Receptor y 4 *Routers* ubicados en esquinas del aula), dividan una frase de 4 palabras en **4 sobres/tarjetas numeradas** con IP origen, IP destino y número de secuencia:
1. Envíen los 4 paquetes por caminos distintos entre los routers (simulen que el paquete `2/4` se "pierde" en un router congestionado).
2. El Receptor debe detectar qué paquete falta, solicitar su **reenvío (protocolo TCP)** y reconstruir el mensaje final.
3. **Registro en carpeta:** Dibujen el recorrido de los 4 paquetes y respondan: *¿Por qué dividir archivos en paquetes pequeños es mucho más eficiente que enviar un archivo entero sin cortar?*

---

### BLOQUE 4 · Ticket de Salida / Cierre (15 min)
1. ¿Qué diferencia existe entre una **IP privada** (dentro de tu casa) y una **IP pública** (hacia Internet)?
2. ¿Qué pasaría si escribieras `www.abc.gob.ar` pero el servidor **DNS** estuviera caído?

---

### EXPANSIÓN DIGITAL (Vía B) Y PRÁCTICA INTERACTIVA
* **Laboratorio:** Abrí la terminal (`cmd` o Terminal Linux) y ejecutá `ping www.google.com.ar` y `tracert` / `traceroute` para ver la IP real, la latencia (ms) y los saltos de routers.
* **En la plataforma:** Simulá pérdida y retransmisión en **Actividades Interactivas → Módulo 2: Viaje de un mensaje**.
