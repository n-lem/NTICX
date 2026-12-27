# ESCUELA DE EDUCACIÓN SECUNDARIA N° 33 “16 DE SEPTIEMBRE”
**Materia:** NTICx (4° 1°) | **Docente:** Nahuel Lemos | **Ciclo Lectivo:** 2026  
**Estudiante:** __________________________________________________ | **Fecha:** ____/____/2026  

---

## FICHA DE ACTIVIDADES N° 4 | Arquitectura de la Computadora: El Modelo Von Neumann
* **Módulo 1:** Alfabetización Informática-Computacional | **Clase:** 4 | **Duración:** 120 min
* **Objetivo:** Identificar los componentes internos fundamentales de una computadora (CPU: UC y ALU; Memorias RAM y ROM; Buses y Almacenamiento) y comprender el ciclo de ejecución de instrucciones (*Fetch–Decode–Execute*).

---

### BLOQUE 1 · Disparador Inicial (15 min)
Observando una placa madre real (o el esquema del pizarrón), respondé intuitivamente:
1. Cuando escribís un trabajo en la computadora y **se corta la luz antes de apretar Guardar**, ¿por qué se pierde lo que estabas escribiendo pero **no** se pierden los archivos viejos ni el sistema operativo?
2. ¿Qué componente creés que "calcula" y cuál "recuerda temporalmente"?

---

### BLOQUE 2 · Práctica Guiada en Carpeta (45 min)

#### 1. Diagrama de Bloques de Von Neumann
Completá los espacios del diagrama de bloques en tu carpeta indicando la función de la **UC** y la **ALU**:

```
[ Dispositivos de Entrada ] ---> [                      ] ---> [ Dispositivos de Salida ]
                                 [  C P U  (Procesador) ]
                                 [   - UC: __________   ]
                                 [   - ALU: _________   ]
                                        ^      |
                                        |      v
                                 [  MEMORIA PRINCIPAL   ]
                                 [     ( RAM / ROM )    ]
                                        ^      |
                                        |      v
                                 [ ALMACENAMIENTO SEC.  ]
                                 [  (Disco / SSD / USB) ]
```

#### 2. Relación de Componentes y Funciones
Indicá a qué componente corresponde cada función (**UC**, **ALU**, **RAM**, **ROM**, **Buses**):
* `[ _______ ]` Realiza operaciones matemáticas (sumas, restas) y comparaciones lógicas.
* `[ _______ ]` Memoria no volátil de solo lectura con las instrucciones de arranque (BIOS/UEFI).
* `[ _______ ]` Coordina y dirige el tráfico de instrucciones buscando qué ejecutar a continuación.
* `[ _______ ]` Memoria rápida y volátil donde residen los programas activos; se borra al apagar.
* `[ _______ ]` Pistas electrónicas por donde circulan datos, direcciones y señales de control.

---

### BLOQUE 3 · Desafío de Taller: "La Computadora Humana" (Sadosky Unplugged) (45 min)
En la simulación corporal en el aula se asignan roles (UC, ALU, casilleros de RAM, Entrada y Salida) para ejecutar paso a paso la instrucción `Resultado = 5 + 3`.

**Registro técnico en carpeta:**
1. **Paso 1 (Entrada → RAM):** ¿En qué casilleros de la memoria RAM se guardaron los números `5` y `3`?
2. **Paso 2 (Fetch / Decode — UC):** ¿Qué instrucción leyó la Unidad de Control y a quién le ordenó trabajar?
3. **Paso 3 (Execute — ALU):** ¿Qué cálculo realizó la ALU y dónde devolvió el valor `8`?
4. **Paso 4 (Salida):** ¿Cómo se mostró el resultado al usuario?
5. **Cuadro comparativo final:** Armá un cuadro de 3 filas comparando **RAM**, **ROM** y **SSD/Disco** según: *¿Es volátil?*, *Velocidad* y *Para qué se usa*.

---

### BLOQUE 4 · Ticket de Salida / Cierre (15 min)
1. Si una computadora anda lenta al abrir muchas pestañas del navegador a la vez, ¿qué componente suele estar saturado: la **ROM** o la **RAM**? Explicá por qué.
2. ¿Por qué el modelo de Von Neumann de 1945 sigue explicando cómo funciona tu celular actual?

---

### EXPANSIÓN DIGITAL (Vía B) Y PRÁCTICA INTERACTIVA
* **Laboratorio:** Abrí el *Administrador de Tareas* (Windows) o *Monitor del Sistema* (Huayra Linux) y observá en vivo el porcentaje de uso de CPU y RAM.
* **En la plataforma:** Explorá cada bloque en **Actividades Interactivas → Módulo 1: Explorador de Von Neumann**.
