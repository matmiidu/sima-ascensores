# Cierre · Carga de la cartera

> **SIMULACIÓN.** Ascensores Altavía es ficticia, así que no existe una cartera real. Se cargó la planilla del
> caso, la misma de A03 (`docs/entrega1/a03/planilla_actual.csv`). La carga sí se ejecutó, con la aplicación y con
> PostgreSQL. No se comparó con edificios reales.

**Fecha:** 30 de noviembre de 2026.
**Dónde:** PostgreSQL 17 del ambiente de despliegue, en una base aparte (`sima_cierre`) con seis técnicos y sin
edificios. La base se eliminó al terminar; la base de la demostración no se usó.
**Cómo:** recorrido automático en Firefox, en pantalla de celular (400 px), con el usuario `asistente`.

## Resultado

| Control | Resultado |
|---|---|
| Filas revisadas | 144 |
| Equipos cargados | 139, en 62 edificios |
| Filas que no se importaron | 5: 4 repetidas y 1 de un equipo retirado |
| Filas con avisos | 14: 9 sin fecha de certificación y 5 con la comuna corregida |
| Revisar la planilla antes de confirmar | No guardó nada |
| Cargar la planilla otra vez | 139 sin cambios; no duplicó nada |
| Edificios sin técnico | 0 |
| Calendario de noviembre con la cartera cargada | 139 de 139 equipos con visita, solo en días hábiles |
| Certificaciones | 11 vencidas, 9 vencen en los próximos 60 días y 9 sin fecha |

El detalle está en `recorrido_cierre.txt` y en las capturas `cierre_01` a `cierre_04`.

## Datos que faltan después de cargar

La planilla no trae estos datos. SIMA no los inventa, y hay que completarlos en la ficha de cada edificio.

| Dato | Situación | Efecto |
|---|---|---|
| Tipo de uso | Los 62 edificios quedaron como residenciales, la opción elegida al importar. En el caso, 14 son de otros usos | En esos 14, la ficha indica una certificación cada dos años en vez de cada año |
| Contacto del administrador | Ninguno de los 62 edificios quedó con correo | No se puede preparar el correo para el administrador |
| Fecha de certificación | 9 equipos sin fecha | Aparecen en "Sin fecha" en Certificaciones; no se puede saber cuándo vencen |

En el recorrido se corrigió el correo de un edificio, como ejercicio. Los demás datos no se completaron porque no
hay una empresa que pueda entregarlos.

## Conclusión

La carga funciona con la planilla del caso y no deja entrar equipos repetidos ni retirados. Para usar SIMA en una
empresa real, antes hay que completar esos datos y comparar la cartera con los edificios.
