# Cierre · Balance de indicadores

**Fecha:** 30 de noviembre de 2026.

> **Ningún indicador del plan se puede dar por cumplido todavía.** Las metas de la Evaluación 2 son a 6 meses de
> uso y su línea base es un supuesto del caso. Como ninguna empresa ha usado SIMA, no hay resultados que medir. Los
> valores de este documento muestran cómo funciona la aplicación, no que se haya alcanzado una meta.

## Indicadores del plan (Evaluación 2, Tabla 2)

| Indicador | Línea base (supuesta) | Meta a 6 meses | Resultado | Qué se comprobó en SIMA |
|---|---|---|---|---|
| Mantenciones hechas dentro de su mes | 88% | 98% | **Sin medir** | El calendario dio visita a 139 de 139 equipos. Se registraron 2 mantenciones como ejercicio, que no sirven para medir el cumplimiento |
| Días hábiles entre la visita y el envío del informe | 9 días | 2 días o menos | **Sin medir** | Con todas las mantenciones del edificio registradas, el PDF se descargó en 1,1 segundos. No es el plazo de envío |
| Certificaciones vencidas sin aviso previo, por año | 5 | 0 | **Sin medir** | Con la planilla del caso, SIMA mostró 11 vencidas, 9 por vencer en 60 días y 9 sin fecha. No se sabe si las 11 tuvieron aviso |
| Horas semanales de transcripción y despacho | 10 h | 4 h | **Sin medir** | El informe usa los datos del checklist sin transcribirlos. No se midieron horas de trabajo |

## Cómo se medirían

La medición empieza cuando una empresa use SIMA. Se puede revisar cada mes y comparar con la meta a los 6 meses.

| Indicador | Cálculo | ¿SIMA tiene los datos? |
|---|---|---|
| Cumplimiento del plan | Visitas realizadas en su mes / visitas programadas del mes | Sí. Conviene anotar el total programado, porque eliminar un equipo sin historial también borra sus visitas programadas |
| Plazo del informe | Días hábiles entre la visita y el envío | Solo en parte: guarda la fecha de la mantención, pero no la de envío. Hay que anotarla aparte |
| Certificaciones sin aviso | Certificaciones que vencieron sin un aviso anterior | Solo en parte: guarda el vencimiento actual, pero no los avisos enviados ni los vencimientos anteriores. Hay que anotarlos aparte |
| Horas administrativas | Horas semanales de transcripción y despacho | No. La asistente tendría que anotarlas |

Guardar en SIMA los envíos, los avisos y los vencimientos anteriores es una mejora propuesta. No está construida.

## Criterios de aceptación del plan (Evaluación 2, sección 1.7)

| Criterio | Estado | Evidencia |
|---|---|---|
| El jefe técnico genera el calendario de un mes sin usar la planilla | Comprobado en la aplicación | 139 de 139 equipos (`cierre_03`). La planilla solo se usó para cargar la cartera |
| Un técnico completa una visita desde su celular | **Comprobado en parte** | Funciona en una pantalla de 400 px, en un computador. Falta probarlo en un celular real |
| El informe en PDF sale sin transcripción | Comprobado en la aplicación | Informe descargado en el recorrido (`cierre_07`) |
| El sistema lista las certificaciones que vencen en los próximos 60 días | Comprobado en la aplicación | 9 por vencer (`cierre_04`) |

Estas comprobaciones las hizo el equipo con usuarios de prueba. No equivalen a la aceptación de una empresa real.

## Balance del trabajo

| Parte | Puntos | Estado |
|---|---|---|
| Comprometido en la Evaluación 2: H01, S01, H03, H04, H06, H09 y H10 | 23 | Terminado |
| Adicional de la Entrega 3: H07 y H02 (posteriores en la Evaluación 2) | 11 | Terminado; es un cambio al plan |
| Cambio del Cierre: H11 | 3 | Terminado; no estaba en el plan |
| **Total construido** | **37** | |

- **Calidad:** 90 de 90 pruebas automáticas aprobadas, con SQLite y con PostgreSQL.
- **Costos:** no se registraron las horas reales, así que no se pueden comparar con las 69 horas-persona
  estimadas ($365.700). Los puntos no se convierten en horas. Tampoco se contrató alojamiento ni dominio: los
  $158.190 anuales siguen siendo una estimación, igual que el ahorro de $1.152.000 al año.

## Riesgos al cierre

| Riesgo | Situación |
|---|---|
| R1 Sin señal en las salas de máquinas | Funciona en las pruebas del navegador. **Sigue abierto** hasta probarlo en un celular real |
| R2 Los técnicos rechazan la aplicación | **Sigue abierto, en prioridad Media**: no hubo una capacitación con técnicos reales |
| R3 Planilla con errores | La importación no deja entrar repetidos ni retirados. Falta completar los datos que la planilla no trae |
| R4 Menos capacidad por otras asignaturas | Las tres entregas se terminaron. Sin registro de horas, no se puede saber si la capacidad real bajó |
| R5 El certificador objeta el informe | Prioridad Baja, pero **sigue abierto**: ningún certificador real ha revisado un informe |

## Pendientes

1. Publicar SIMA en un servidor con dominio propio y probarla en un celular real, dentro de un subterráneo.
2. Capacitar a usuarios reales y volver a revisar R2.
3. Completar los datos que no trae la planilla y comparar la cartera con los edificios.
4. Pedir a un certificador que revise un informe.
5. Medir la línea base antes de empezar y los indicadores durante 6 meses de uso.

Todos necesitan una empresa, usuarios, un certificador o un servidor reales.
