/**
 * recibir-respuestas.gs — Recibe las respuestas de los formularios de la plantilla
 * y agrega una fila por respuesta en la planilla de Google Sheets.
 *
 * Un mismo script sirve para varias encuestas: cada una escribe en SU hoja
 * (pestaña), según el identificador de la encuesta (data-encuesta en el HTML).
 *
 * Cómo usarlo:
 * 1. Abrí la planilla de Google Sheets donde van las respuestas (planilla cruda,
 *    separada del tablero) → Extensiones → Apps Script.
 * 2. Pegá este archivo y guardá.
 * 3. Implementar → Nueva implementación → Tipo: Aplicación web.
 *    Ejecutar como: tu cuenta · Quién tiene acceso: Cualquier usuario.
 *    (Si ya estaba implementado: Implementar → Gestionar implementaciones →
 *    editar (lápiz) → Versión: «Nueva versión» → Implementar. La URL no cambia.)
 * 4. Copiá la URL que termina en /exec y pegala en el formulario HTML:
 *    <form class="encuesta" … data-endpoint="https://script.google.com/macros/s/…/exec">
 *
 * Cada pregunta queda en su columna (p01_…, p02_…). Las columnas nuevas se
 * agregan solas al final. Las respuestas múltiples se guardan separadas por " | ".
 */

// Hoja de cada encuesta. Las que no estén acá usan su propio identificador como nombre.
const HOJAS = {
  'relevamiento-capacitacion-2027-modelo-a': 'Respuestas',      // Modelo A (ya en uso)
  'cierre-ciclo-anual-2026-modelo-b': 'Cierre anual 2026'        // Modelo B
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);                         // evita que dos envíos simultáneos se pisen
  try {
    const datos = JSON.parse(e.postData.contents);
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const nombreHoja = (HOJAS[datos.encuesta] || String(datos.encuesta || 'Respuestas')).slice(0, 90);
    const hoja = libro.getSheetByName(nombreHoja) || libro.insertSheet(nombreHoja);

    // Encuestas anónimas: la hora de recepción también se redondea a la hora en punto
    const recibido = new Date();
    if (datos.anonima === true) recibido.setMinutes(0, 0, 0);

    const fila = Object.assign({
      recibido: recibido,                       // fecha y hora automáticas del servidor
      encuesta: datos.encuesta,
      version: datos.version,
      codigo: datos.codigo,
      fecha_envio: datos.fecha
    }, aplanar(datos.respuestas || {}));

    const encabezado = hoja.getLastColumn()
      ? hoja.getRange(1, 1, 1, hoja.getLastColumn()).getValues()[0]
      : [];
    Object.keys(fila).forEach(function (k) { if (encabezado.indexOf(k) === -1) encabezado.push(k); });
    hoja.getRange(1, 1, 1, encabezado.length).setValues([encabezado]).setFontWeight('bold');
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
    // Celulares y códigos como texto, para que Sheets no los convierta en número
    o[k] = Array.isArray(v) ? v.join(' | ') : (/^\d{8,}$/.test(String(v)) ? "'" + v : v);
  });
  return o;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
