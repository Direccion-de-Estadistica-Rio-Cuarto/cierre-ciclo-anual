/* ==========================================================================
   encuesta-cierre-anual.js — Lo propio de la Encuesta de cierre de ciclo anual
   (Modelo B, todo el personal). Se carga ANTES de encuesta.js, después de
   js/organigrama.js y js/catalogo-capacitacion.js.

   · P4 y P5: Secretaría / Subsecretaría y Dirección o Área, desde el organigrama
     (mismo archivo que el Modelo A).
   · P23: catálogo único de temas (mismo que el Modelo A) + «Otro (especificar)».
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- P4 y P5: organigrama ----------------------------------------- */
  var ORGANIGRAMA = window.ORGANIGRAMA || [];
  var UNIDADES = {};
  ORGANIGRAMA.forEach(function (g) { g.unidades.forEach(function (u) { UNIDADES[u.nombre] = u; }); });

  var selSec = doc.getElementById('p04'), selArea = doc.getElementById('p05'), cabecera = doc.getElementById('p04-cabecera');
  selSec.insertAdjacentHTML('beforeend', ORGANIGRAMA.map(function (g) {
    return '<optgroup label="' + esc(g.grupo) + '">' + g.unidades.map(function (u) {
      return '<option value="' + esc(u.nombre) + '">' + esc(u.nombre) + '</option>';
    }).join('') + '</optgroup>';
  }).join(''));

  function cargarAreas(unidad) {
    var u = UNIDADES[unidad];
    cabecera.value = u ? u.secretaria : '';
    selArea.innerHTML = '<option value="">' + (u ? 'Elegí la Dirección o Área' : 'Primero elegí la Secretaría / Subsecretaría') + '</option>' +
      (u ? u.areas.map(function (a) { return '<option value="' + esc(a[0]) + '">' + esc(a[0]) + '</option>'; }).join('') +
        '<option value="otro">Otro (especificar)</option>' : '');
    selArea.disabled = !u;
  }
  selSec.addEventListener('change', function () { cargarAreas(selSec.value); });
  cargarAreas('');

  /* ---------- P23: catálogo único + «Otro (especificar)» -------------------- */
  var CATALOGO = window.CATALOGO_CAPACITACION || [];
  $$('[data-catalogo]').forEach(function (cont) {
    var nombre = cont.dataset.catalogo;
    cont.innerHTML = CATALOGO.map(function (g) {
      return '<p class="catalogo__grupo">' + esc(g.grupo) + '</p>' + g.ejes.map(function (e) {
        return '<p class="catalogo__eje">' + esc(e.eje.replace(/^[A-Z]\d+\.\s*/, '')) + '</p>' +
          '<div class="catalogo__temas">' + e.temas.map(function (t) {
            return '<label class="opcion' + (t[0].charAt(0) === 'E' ? ' opcion--ancha' : '') + '"><input type="checkbox" name="' + nombre + '" value="' + t[0] + '"> ' + esc(t[1]) + '</label>';
          }).join('') + '</div>';
      }).join('');
    }).join('') +
    '<p class="catalogo__eje">Otro tema</p><div class="catalogo__temas">' +
      '<label class="opcion opcion--otro opcion--ancha"><input type="checkbox" name="' + nombre + '" value="otro"> Otro (especificar)' +
      '<input class="campo" type="text" name="' + nombre + '_otro" data-otro-texto aria-label="Especificá qué otro tema" placeholder="¿Qué tema?" maxlength="200"></label></div>';
  });

  /* ---------- Borrador: rearmar P5 antes de cargar los valores ------------- */
  doc.addEventListener('encuesta:restaurar', function (e) {
    if (e.detail.p04_secretaria) { selSec.value = e.detail.p04_secretaria; cargarAreas(e.detail.p04_secretaria); }
  });
})();
