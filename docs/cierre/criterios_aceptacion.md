# Cierre · Criterios de aceptación de H11 y cómo se comprobaron

## H11 · Modificar y eliminar edificios y ascensores (SIMA-36, 3 puntos)

> Como jefe técnico, quiero corregir los datos de un edificio o de un ascensor y eliminar los que se
> registraron por error, para que la cartera tenga solo datos correctos.

Requisito: RF-10 (ficha en Confluence). Depende de H01. Rama: `feature/SIMA-36-modificar-eliminar`.

H11 es un cambio nuevo del 30 de noviembre de 2026, dentro de la etapa de Cierre. No estaba en el plan de la
Evaluación 2: la clase 8 informó que la evaluación final pide crear, consultar, modificar y eliminar, y la
aplicación solo permitía crear y consultar. Como dice el plan, el cambio entró como un elemento nuevo del backlog.

| Criterio | Comprobación |
|---|---|
| CA-01 Los cambios válidos de un edificio o de un ascensor se guardan y se ven en la ficha | `test_modifica_un_edificio_y_al_consultarlo_trae_los_datos_nuevos` · `test_modifica_un_ascensor_y_al_consultarlo_trae_los_datos_nuevos` · `test_guardar_con_el_mismo_identificador_o_direccion_no_cuenta_como_repetido` · capturas h11_03 y h11_04 |
| CA-02 Con un dato inválido o repetido no se guarda, se dice qué corregir y se conserva lo escrito | `test_modificar_con_un_dato_repetido_o_invalido_no_guarda` · captura h11_02 |
| CA-03 Antes de borrar se muestra qué se borra y se pide confirmar; después ya no aparece | `test_elimina_un_ascensor_con_sus_visitas_programadas_y_antes_avisa_cuantas_son` · `test_elimina_un_edificio_con_sus_ascensores_y_visitas_programadas` · capturas h11_05 a h11_07 |
| CA-04 Con historial de mantención no se elimina, se explica por qué y no se borra nada | `test_con_mantenciones_registradas_no_se_elimina_y_dice_por_que` · `test_una_visita_no_realizada_tambien_es_historial` · captura h11_08 |
| CA-05 Un técnico no puede modificar ni eliminar | `test_un_tecnico_no_modifica_ni_elimina` |
| Los demás errores también responden con un mensaje claro | `test_eliminar_un_tecnico_o_una_visita_en_uso_responde_con_un_mensaje` · `test_modificar_o_eliminar_lo_que_no_existe_responde_404` |

## Los cuatro escenarios de la clase 8

Recorrido del 30 de noviembre de 2026 en Firefox, en pantalla de celular (400 px) y con una base aparte. El
detalle de cada paso está en `recorrido_h11.txt`.

| Escenario | Datos | Esperado | Obtenido | Evidencia |
|---|---|---|---|---|
| Éxito: crear y consultar | Edificio Alameda (Dos Sur 1450, Talca, oficinas) con A1 y A2, Otis, 8 paradas, 630 kg | Se guardan y la ficha muestra los datos | Igual | h11_01 |
| Éxito: modificar | A2 pasa a 12 paradas; el edificio pasa a "Edificio Alameda Norte", mixto, con Luis Muñoz | Se ven los datos nuevos; los del edificio siguen al recargar | Igual | h11_03 y h11_04 |
| Éxito: eliminar | A2 y después el edificio, con visitas ya programadas | Avisa qué más se borra, pide confirmar y después no aparecen | Igual; cancelar no borra nada | h11_05 a h11_07 |
| Conflicto: dato repetido | Cambiar el identificador de A2 a A1 | No se guarda, dice qué corregir y conserva lo escrito | "Ya existe el ascensor A1 en este edificio. Usa otro identificador."; las 12 paradas escritas se conservan | h11_02 |
| Conflicto: con historial | Eliminar A1 del Edificio Plaza, que tiene una mantención | No se elimina y explica por qué | "No se puede eliminar A1: tiene 1 visita con historial de mantención..." y no ofrece borrar | h11_08 |
| Dato inválido | A2 con 1 parada | No se guarda | El formulario no lo envía; el servidor también lo rechaza (prueba automática) | `recorrido_h11.txt` |
| Sin permiso | El técnico Luis intenta modificar y eliminar un edificio con la API | Se bloquea y no cambia nada | Respuesta 403: "Solo el jefe técnico puede hacer cambios en la cartera y en el calendario." | `recorrido_h11.txt` |

## Pruebas y persistencia

Verificado el 30 de noviembre de 2026, en la rama de H11:

- **90 de 90 pruebas automáticas aprobadas** con SQLite y con PostgreSQL 17, en el ambiente de despliegue. Once
  son nuevas, de H11.
- **Los datos se conservan al reiniciar:** en el despliegue se creó y modificó un edificio de prueba, se
  reiniciaron los tres contenedores, se consultó con los mismos datos y al final se eliminó (204, y 404 al
  consultarlo).

## Qué cambió

- **Servidor:** `cartera/eliminacion.py` revisa qué se borraría y aplica la regla del historial. Se usa en
  `GET .../eliminacion/`, que solo revisa, y en `DELETE`, que revisa otra vez y borra todo o nada. Si hay
  historial responde 409 con el motivo; antes respondía un error 500.
- **Errores:** `config/errores.py` responde 409 con un mensaje al eliminar un técnico o una visita en uso.
- **Pantallas:** la ficha del edificio permite modificar y eliminar el edificio y cada ascensor. Registrar y
  modificar usan el mismo formulario, y cada operación avisa su resultado. La ficha ahora muestra también el
  correo del administrador, la capacidad y el número de serie.
- **Caché:** la revisión previa a eliminar no se guarda en el navegador, para no confirmar con datos viejos.

## Límites

- Al cambiar el técnico de un edificio, sus visitas ya programadas no cambian. El formulario lo avisa.
- Los técnicos se siguen administrando en el panel de administración.
