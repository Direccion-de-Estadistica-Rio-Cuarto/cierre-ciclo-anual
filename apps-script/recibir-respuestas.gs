/**
 * recibir-respuestas.gs — Encuesta de cierre de ciclo anual (Modelo B, versión 3.1).
 * Recibe cada respuesta del formulario y agrega una fila en SU PROPIA planilla de
 * Google Sheets (separada del relevamiento de necesidades y del tablero).
 *
 * Cómo usarlo:
 * 1. Creá una planilla nueva de Google Sheets para esta encuesta
 *    (por ejemplo «Cierre de ciclo anual 2026 — respuestas») → Extensiones → Apps Script.
 * 2. Borrá el código de ejemplo, pegá este archivo y guardá.
 * 3. Implementar → Nueva implementación → Tipo: Aplicación web.
 *    Ejecutar como: tu cuenta · Quién tiene acceso: Cualquier usuario.
 *    (La primera vez Google pide autorizar el acceso a la planilla.)
 *    Si cambiás el código más adelante: Implementar → Gestionar implementaciones →
 *    editar (lápiz) → Versión: «Nueva versión» → Implementar. La URL no cambia.
 * 4. Copiá la URL que termina en /exec y pegala en index.html:
 *    <form class="encuesta" … data-endpoint="https://script.google.com/macros/s/…/exec">
 *
 * Las respuestas van a la hoja «Respuestas», una fila por persona, con las columnas
 * siempre en el orden del formulario (COLUMNAS). Si el formulario agrega un campo
 * que no está en la lista, su columna se agrega sola al final.
 * Las respuestas múltiples se guardan separadas por " | ".
 */

const HOJA = 'Respuestas';
const PREFIJO_ENCUESTA = 'cierre-ciclo-anual-';   // data-encuesta del formulario (cierre-ciclo-anual-2026-modelo-b)

// Orden de las columnas: datos del envío y luego las preguntas de la versión 3.1.
const COLUMNAS = [
  'recibido', 'encuesta', 'version', 'codigo', 'fecha_envio',
  // Bloque 1 · Perfil
  'p01_contratacion', 'p01_contratacion_otro', 'p02_edad', 'p00_genero', 'p00_genero_detalle',
  'p04_secretaria', 'p04_secretaria_cabecera', 'p05_nivel', 'p06_antiguedad',
  // Bloque 2 · Filtro
  'p07_internas', 'p07_1_motivo_no', 'p07_1_motivo_no_otro', 'p08_externas',
  // Bloques 3 y 4 · Capacitaciones internas y condiciones de aplicación
  'p09_motivo_inscripcion', 'p09_motivo_inscripcion_otro', 'p10_aplicacion', 'p11_condiciones',
  // Bloque 5 · Carrera administrativa
  'p12_categoria', 'p13_puntaje', 'p14_sin_puntos',
  // Bloque 6 · Capacitaciones externas
  'p15_motivo_externas', 'p15_motivo_externas_otro',
  // Bloque 7 · Acceso e información
  'p16_medios', 'p16_medios_otro',
  // Bloque 8 · Valoración de la oferta interna
  'p17_valoracion', 'p17_1_deficiencias', 'p17_1_deficiencias_otro',
  'p18_cobertura', 'p18_1_faltantes', 'p18_1_faltantes_otro',
  // Bloque 9 · Necesidades del año siguiente
  'p19_temas', 'p19_temas_otro', 'p19_1_especificas', 'p20_modalidad',
  // Bloque 10 · Comentario final
  'p21_comentario'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);                         // evita que dos envíos simultáneos se pisen
  try {
    const datos = JSON.parse(e.postData.contents);
    if (String(datos.encuesta || '').indexOf(PREFIJO_ENCUESTA) !== 0) {
      return respuesta({ ok: false, error: 'Este script recibe solo la encuesta de cierre de ciclo anual.' });
    }

    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);

    // Encuesta anónima: la hora de recepción se redondea a la hora en punto
    const recibido = new Date();
    if (datos.anonima !== false) recibido.setMinutes(0, 0, 0);

    const fila = Object.assign({
      recibido: recibido,
      encuesta: datos.encuesta,
      version: datos.version,
      codigo: datos.codigo,
      fecha_envio: datos.fecha
    }, aplanar(datos.respuestas || {}));

    // Encabezado: el de la hoja (si ya existe) + las columnas que falten, en orden
    const encabezado = hoja.getLastColumn()
      ? hoja.getRange(1, 1, 1, hoja.getLastColumn()).getValues()[0].filter(String)
      : [];
    COLUMNAS.concat(Object.keys(fila)).forEach(function (k) {
      if (encabezado.indexOf(k) === -1) encabezado.push(k);
    });
    hoja.getRange(1, 1, 1, encabezado.length).setValues([encabezado]).setFontWeight('bold');
    hoja.setFrozenRows(1);
    hoja.appendRow(encabezado.map(function (k) { return fila[k] === undefined ? '' : fila[k]; }));

    return respuesta({ ok: true, codigo: datos.codigo });
  } catch (err) {
    return respuesta({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function aplanar(r) {
  const o = {};
  Object.keys(r).forEach(function (k) {
    const v = r[k];
    // Números largos como texto, para que Sheets no los convierta
    o[k] = Array.isArray(v) ? v.join(' | ') : (/^\d{8,}$/.test(String(v)) ? "'" + v : v);
  });
  return o;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
