# Encuesta de cierre de ciclo anual

Encuesta anónima de cierre de ciclo anual para todo el personal del municipio (planta, contratados,
cooperativas y locaciones) · Departamento de Capacitación (RRHH) · Dirección General de Estadísticas,
Control de Calidad y Procesos. Versión 3.1 del modelo: el borrador 3 validado más las modificaciones
que pidió el área (ver «Cambios de la versión 3.1»).

Usa el mismo sistema de diseño que los tableros de Datos Río Cuarto y que el
[Relevamiento de necesidades de capacitación](https://github.com/Direccion-de-Estadistica-Rio-Cuarto/capacitacion-necesidades).

```
index.html                     ← la encuesta (es lo que abre el sitio en GitHub Pages)
css/                           ← estilos, colores y fuente Google Sans
js/encuesta.js                 ← lógica común: bloques, validación, condicionales, envío
js/encuesta-cierre-anual.js    ← lo propio de esta encuesta (P4, P19 y 19.1)
js/organigrama.js              ← secretarías para P4 (generado desde el organigrama en Excel)
js/catalogo-capacitacion.js    ← catálogo único de temas (P19), el mismo que el relevamiento
assets/                        ← fuente, escudos, firmas y el PDF del Decreto 1681/2023
apps-script/recibir-respuestas.gs ← recibe las respuestas en la planilla de Google Sheets
herramientas/organigrama-a-js.py  ← regenera js/organigrama.js si cambia el organigrama
```

## Año
`<meta name="anio" content="2026">` en `index.html` es el año del ciclo; el de la oferta siguiente
(2027) se calcula solo.

## Cambios de la versión 3.1
Modificaciones solicitadas por el área sobre el borrador 3 (numeración del borrador 3 → versión 3.1):

| Borrador 3 | Cambio | Versión 3.1 |
|---|---|---|
| P5 (Dirección o Área) | Se quitó: pedir secretaría y área resta anonimato. Los cortes llegan hasta secretaría | Eliminada; la numeración se corre |
| P13 (condiciones de aplicación) | Se quitó la opción «Cursé dentro del horario laboral» | P11 |
| P15 (recuadro informativo) | Nuevo texto: regla de los 5 puntos por año en períodos de tres años y tabla del art. 7° | P13 |
| P23 (temas 2027) | Nuevo enunciado: «Elegí hasta 3 temas en los que necesitás capacitarte en 2027» | P19 |
| P23, módulo E | Quien elige E1.1 indica en qué necesita capacitarse (hasta 3, con «Agregar otra»; obligatoria) | 19.1 (nueva) |
| P10, P20 y P22 | Se numeran según la pregunta de la que dependen | 7.1, 17.1 y 18.1 |

Los nombres de las columnas de la planilla siguen la numeración nueva (`p05_nivel`, `p07_internas`,
`p07_1_motivo_no`, … `p19_temas`, `p19_1_especificas`, `p20_modalidad`, `p21_comentario`).
El envío lleva `version: "3.1"`.

## Recorridos
- Siempre: P1 a P8, P16, P19, P20 y P21.
- 7.1 si P7 = B o C (hasta 3 motivos).
- Bloques 3 y 4 (P9 a P11) si P7 = A. En P9, «Sumar puntos para la carrera administrativa» solo
  aparece para planta permanente.
- Bloque 5 (carrera administrativa) si P1 = Planta permanente; P13 y P14 si P12 = Sí.
  Si P13 = «No lo conozco», se muestra un recuadro informativo con la regla de los 5 puntos por año
  y la tabla de puntaje del art. 7° (Ordenanza N° 1232/19 y Decreto N° 1212/2022).
- Bloque 6 (P15) si P8 = Sí.
- Bloque 8 (P17 y P18) si P7 = A o B; 17.1 si P17 es Regular o peor; 18.1 si P18 es En desacuerdo o
  Totalmente en desacuerdo.
- 19.1 si en P19 se elige E1.1 (capacitaciones específicas del área de trabajo).
- P21 es obligatoria si P17 es Regular o peor; si no, opcional.

## Anonimato
No se pide nombre, mail ni cuenta. Al enviar, la hora se redondea a la hora en punto y los textos
libres se envían sin correos ni números de documento (se reemplazan). Los resultados se publican
solo con 5 respuestas o más por corte.

## Respuestas (Google Sheets)
**Estado actual: conectada.** El `<form>` de `index.html` tiene en `data-endpoint` la URL `/exec` de la
aplicación web de la planilla de esta encuesta: cada envío se guarda como una fila. (Con
`data-endpoint=""` vuelve al modo revisión: se puede completar y enviar, pero no se guarda nada.)

Esta encuesta tiene **su propia planilla**, separada del relevamiento de necesidades y del tablero.
Para conectarla:

1. Crear una planilla nueva de Google Sheets → **Extensiones → Apps Script**.
2. Pegar `apps-script/recibir-respuestas.gs` en lugar del código de ejemplo y guardar.
3. **Implementar → Nueva implementación → Aplicación web**, «Ejecutar como: tu cuenta» y
   «Quién tiene acceso: Cualquier usuario».
4. Poner la URL `/exec` en `data-endpoint` del `<form>` de `index.html`.

Las respuestas van a la hoja **«Respuestas»**, una fila por persona, con las columnas en el orden
del formulario (lista `COLUMNAS` del script). El script rechaza envíos de otras encuestas.
Si se cambia el script: **Implementar → Gestionar implementaciones → editar → Versión: Nueva versión
→ Implementar** (la URL `/exec` no cambia).

## Organigrama
Si cambia el organigrama, desde la carpeta del repositorio (requiere `pip install openpyxl`):

```
python herramientas/organigrama-a-js.py ORGANIGRAMA.xlsx js/organigrama.js
```

## Publicación
GitHub Pages desde la rama `main`, carpeta `/ (root)`. Para verla en la computadora: Live Server en
VS Code, o `python -m http.server 5500` y abrir `http://localhost:5500/`.
