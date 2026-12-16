# Encuesta de cierre de ciclo anual

Encuesta anónima de cierre de ciclo anual para todo el personal del municipio (planta, contratados,
cooperativas y locaciones) · Departamento de Capacitación (RRHH) · Dirección General de Estadísticas,
Control de Calidad y Procesos. Versión 3 del modelo, validada.

Usa el mismo sistema de diseño que los tableros de Datos Río Cuarto y que el
[Relevamiento de necesidades de capacitación](https://github.com/Direccion-de-Estadistica-Rio-Cuarto/capacitacion-necesidades).

```
index.html                     ← la encuesta (es lo que abre el sitio en GitHub Pages)
css/                           ← estilos, colores y fuente Google Sans
js/encuesta.js                 ← lógica común: bloques, validación, condicionales, envío
js/encuesta-cierre-anual.js    ← lo propio de esta encuesta (P4, P5 y P23)
js/organigrama.js              ← áreas para P4 y P5 (generado desde el organigrama en Excel)
js/catalogo-capacitacion.js    ← catálogo único de temas (P23), el mismo que el relevamiento
assets/                        ← fuente, escudos, firmas y el PDF del Decreto 1681/2023
apps-script/recibir-respuestas.gs ← recibe las respuestas en la planilla de Google Sheets
herramientas/organigrama-a-js.py  ← regenera js/organigrama.js si cambia el organigrama
```

## Año
`<meta name="anio" content="2026">` en `index.html` es el año del ciclo; el de la oferta siguiente
(2027) se calcula solo.

## Recorridos
- Siempre: P1 a P9, P18, P23, P24 y P25.
- P10 si P8 = B o C (hasta 3 motivos).
- Bloques 3 y 4 (P11 a P13) si P8 = A. En P11, «Sumar puntos para la carrera administrativa» solo
  aparece para planta permanente.
- Bloque 5 (carrera administrativa) si P1 = Planta permanente; P15 y P16 si P14 = Sí.
  Si P15 = «No lo conozco», se muestra un recuadro informativo: **texto a validar por Capacitación**
  contra la Ordenanza N° 1232/19 y el Decreto N° 1212/2022.
- Bloque 6 (P17) si P9 = Sí.
- Bloque 8 (P19 a P22) si P8 = A o B; P20 si P19 es Regular o peor; P22 si P21 es En desacuerdo o
  Totalmente en desacuerdo.
- P25 es obligatoria si P19 es Regular o peor; si no, opcional.

## Anonimato
No se pide nombre, mail ni cuenta. Al enviar, la hora se redondea a la hora en punto y los textos
libres se envían sin correos ni números de documento (se reemplazan). Los resultados se publican
solo con 5 respuestas o más por corte.

## Respuestas (Google Sheets)
**Estado actual: modo revisión.** El `<form>` de `index.html` tiene `data-endpoint=""`: la encuesta se
puede completar y enviar para revisarla, pero las respuestas no se guardan en ningún lado. Cuando el
área la apruebe, poner ahí la URL `/exec` de la aplicación web y actualizar el script (abajo).

El formulario envía cada respuesta a la aplicación web de Apps Script de la planilla
(`data-endpoint` en el `<form>`), la misma que usa el relevamiento de necesidades. El script escribe
cada encuesta en su propia hoja: esta va a **«Cierre anual 2026»**.

Para que eso funcione, en Apps Script tiene que estar la versión de `apps-script/recibir-respuestas.gs`
de este repositorio: pegarla, guardar y **Implementar → Gestionar implementaciones → editar →
Versión: Nueva versión → Implementar** (la URL `/exec` no cambia).

## Organigrama
Si cambia el organigrama, desde la carpeta del repositorio (requiere `pip install openpyxl`):

```
python herramientas/organigrama-a-js.py ORGANIGRAMA.xlsx js/organigrama.js
```

## Publicación
GitHub Pages desde la rama `main`, carpeta `/ (root)`. Para verla en la computadora: Live Server en
VS Code, o `python -m http.server 5500` y abrir `http://localhost:5500/`.
