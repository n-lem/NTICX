# PLAN OPERATIVO DE CLASE - NTICx 4° AÑO
**Institución:** EES N° 33 “16 de septiembre” (José C. Paz) | **Profesor:** Nahuel Lemos  

---

## CLASE 11 | Protocolo TCP/IP y Enrutamiento: El Viaje de un Mensaje en Internet
* **Módulo 2:** Redes Digitales de Información (Enfoque Fundación Sadosky)
* **Objetivo:** Comprender los fundamentos de la conmutación de paquetes, las direcciones IP y el rol de los routers en la navegación web.
* **Secuencia Didáctica (120 min):**
  * **Inicio (20 min):** Disparador: *"Si querés enviar una carta de 100 páginas pero el buzón solo acepta sobres de 1 página, ¿cómo hacés para que el receptor pueda armar la carta entera sin perder ninguna hoja?"*.
  * **Desarrollo (70 min):**
    * **Vía A - Desenchufada (Unplugged - Simulación de Paquetes en el Aula):** Se divide un mensaje largo en 4 "paquetes" numerados. Cada paquete lleva: IP de Origen, IP de Destino, Número de Secuencia y Datos. Cuatro alumnos hacen de "Routers" en esquinas del aula. Los paquetes toman diferentes caminos según el tránsito del aula. Si un paquete se "pierde" en el camino, el receptor solicita reenvío (protocolo TCP). El emisor y receptor reconstruyen el mensaje final. Registro del esquema TCP/IP en la carpeta.
    * **Vía B - Digital:** Uso del comando `ping` y `traceroute` (`tracert` en Windows) en la terminal de la computadora para rastrear los saltos de red de un paquete hasta un servidor web.
  * **Cierre (30 min):** Institucionalización: IP pública vs. IP privada, DNS (el traductor de nombres a números) y confiabilidad del protocolo TCP.
---

### Articulación de Recursos de la Plataforma
* **Ficha de Actividades:** Ficha N° 11 (Protocolo TCP/IP y el Viaje de un Mensaje) (4 bloques cronometrados para 120 min).
* **Lectura Teórica:** Módulo 2 · Sección 2.5 (TCP/IP, Paquetes y DNS).
* **Práctica Interactiva Offline:** `actividades.html#paquetes (Viaje de un mensaje)`.

### Guion Docente y Preguntas Mediadoras
* ¿Por qué Internet divide una foto en cientos de paquetes en lugar de mandarla entera de una vez?
* ¿Qué hace el protocolo TCP si el paquete 2 de 4 se pierde por congestión en un router?
* ¿Qué ocurriría al navegar si dejara de funcionar el sistema DNS?

### Errores Frecuentes / Mitos a Desarmar en el Aula
* **Pensar que todos los paquetes de un mensaje viajan por el mismo cable en fila india:** demostrar en la simulación del aula que los routers eligen rutas dinámicas.
* **Confundir IP con nombre de dominio:** reforzar la analogía del DNS como agenda telefónica que traduce nombres a números.

### Evaluación Formativa (RITE) y Plan B sin Conectividad
* **Evidencia en carpeta:** Anatomía del paquete de datos, relación IP/TCP/Router/DNS y esquema en carpeta de la simulación de paquetes del aula.
* **Indicador TEA (Avanzada):** Explica conmutación de paquetes, diferencia los roles de IP, TCP, Router y DNS y reconstruye el mecanismo de reenvío.
* **Acompañamiento TEP / TED:** Comprende la idea de dividir mensajes pero confunde el rol de TCP con el de IP o DNS.
* **Plan B garantizado:** Toda la clase se sostiene con el pizarrón, el Manual impreso/offline y la Ficha N° 11 en carpeta sin requerir Internet ni equipamiento individual.
