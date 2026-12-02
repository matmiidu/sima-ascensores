# Cierre · Capacitación

> **SIMULACIÓN.** Ascensores Altavía y sus usuarios son ficticios. **No se hizo una sesión con personas:** no hay
> asistentes, opiniones ni notas. Lo que sí se hizo fue preparar este material y ejecutar sus ejercicios en la
> aplicación, con un recorrido automático y los usuarios de prueba de cada rol.

**Fecha del recorrido:** 30 de noviembre de 2026, en Firefox, con pantalla de celular (400 px) y PostgreSQL.
**Detalle:** `recorrido_cierre.txt` y capturas `cierre_01` a `cierre_07`.

## Asistente administrativa (usuario `asistente`)

| Ejercicio | Qué debe pasar | Resultado en la aplicación |
|---|---|---|
| 1. Entrar a Cartera | Se ve la cartera vacía de la práctica | Correcto |
| 2. Ir a Importar planilla, elegir el archivo y revisar | Se ve qué pasará con cada fila, sin guardar nada | Correcto: 144 filas |
| 3. Elegir "No se importan" | Cada fila rechazada dice su motivo | Correcto: 5 filas |
| 4. Confirmar la carga | La cartera queda cargada | Correcto: 139 equipos en 62 edificios |
| 5. Revisar la misma planilla otra vez | No hay nada nuevo que importar | Correcto |
| 6. Corregir el correo de un administrador | El cambio queda guardado | Correcto |

## Jefe técnico (usuario `jefe`)

| Ejercicio | Qué debe pasar | Resultado en la aplicación |
|---|---|---|
| 1. Generar el calendario del mes | Todos los equipos tienen visita | Correcto: 139 de 139 |
| 2. Revisar Certificaciones | Se ven las vencidas, por vencer y sin fecha | Correcto: 11, 9 y 9 |
| 3. Revisar Checklists | Se ve el equipo que quedó detenido | Correcto |
| 4. Descargar un informe completo | Se baja el PDF sin transcribir nada | Correcto |
| 5. Escribir al administrador | Se prepara el correo. El PDF se adjunta a mano | Correcto; no se envió ningún correo |
| 6. Intentar eliminar un edificio con historial | No se elimina y se explica por qué | Correcto |

Desde el 2 de diciembre de 2026 la pestaña Checklists ya no está en el menú. El ejercicio 3 se hace en el Calendario, que avisa los equipos detenidos del mes, o desde la ficha del edificio y el informe.

## Técnico (usuario `luis`)

| Ejercicio | Qué debe pasar | Resultado en la aplicación |
|---|---|---|
| 1. Entrar con señal a Mis visitas | La jornada queda guardada en el celular | Correcto: hasta el 6 de diciembre |
| 2. Guardar un checklist incompleto | No se guarda y se marca lo que falta | Correcto |
| 3. Registrar una mantención con una observación | La visita queda realizada | Correcto |
| 4. Sin señal, registrar un equipo detenido | Queda guardado en el celular | Correcto |
| 5. Recuperar la señal | Se envía solo y una sola vez | Correcto: 2 registros en total, sin repetir |

El corte de señal se simuló en el navegador, en un computador. No reemplaza la prueba en un celular real dentro de
un subterráneo.

## Qué falta para una capacitación real

- Hacer la sesión con los usuarios de la empresa y, en el caso de los técnicos, en un edificio y con su celular.
- Anotar la fecha, los asistentes, qué ejercicios hizo cada persona sin ayuda y qué le costó.
- Publicar SIMA con HTTPS para poder abrirla en los celulares.

**Riesgo R2 (los técnicos rechazan la aplicación):** el acta de A02 decía que se volvería a revisar aquí, con
técnicos reales. Eso no ocurrió, así que **sigue abierto, en prioridad Media**. Que los ejercicios funcionen no
demuestra que los técnicos vayan a usar la aplicación.
