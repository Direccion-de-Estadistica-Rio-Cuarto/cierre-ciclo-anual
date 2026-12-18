/* ==========================================================================
   encuesta-cierre-anual.js — Lo propio de la Encuesta de cierre de ciclo anual
   (Modelo B, todo el personal). Se carga ANTES de encuesta.js, después de
   js/organigrama.js y js/catalogo-capacitacion.js.

   · P4: Secretaría / Subsecretaría, desde el organigrama (mismo archivo que el
     Modelo A). Desde la versión 3.1 no se pregunta la Dirección o Área.
   · P19: catálogo único de temas (mismo que el Modelo A) + «Otro (especificar)».
   · 19.1: si elige E1.1, lista con «Agregar otra» (hasta 3), como la 6.1 del
     Modelo A.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- P4: organigrama ---------------------------------------------- */
  var ORGANIGRAMA = window.ORGANIGRAMA || [];
  var UNIDADES = {};
  ORGANIGRAMA.forEach(function (g) { g.unidades.forEach(function (u) { UNIDADES[u.nombre] = u; }); });

  var selSec = doc.getElementById('p04'), cabecera = doc.getElementById('p04-cabecera');
  selSec.insertAdjacentHTML('beforeend', ORGANIGRAMA.map(function (g) {
    return '<optgroup label="' + esc(g.grupo) + '">' + g.unidades.map(function (u) {
      return '<option value="' + esc(u.nombre) + '">' + esc(u.nombre) + '</option>';
    }).join('') + '</optgroup>';
  }).join(''));

  // Secretaría de la que depende (para los cortes cuando eligen una subsecretaría)
  function cargarCabecera() { var u = UNIDADES[selSec.value]; cabecera.value = u ? u.secretaria : ''; }
  selSec.addEventListener('change', cargarCabecera);

  /* ---------- P19: catálogo único + «Otro (especificar)» -------------------- */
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

  /* ---------- 19.1: lista con «Agregar otra» (hasta 3) ---------------------- */
  var MAX_ESPECIFICAS = 3;
  var lista = doc.getElementById('lista-19-1'), botonAgregar = doc.getElementById('agregar-19-1');
  var ICONO_QUITAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function filaTexto() {
    var i = lista.children.length + 1;
    lista.insertAdjacentHTML('beforeend',
      '<div class="lista-textos__fila"><span class="lista-textos__num" aria-hidden="true">' + i + '</span>' +
      '<input class="campo" type="text" name="p19_1_especificas" maxlength="120" aria-label="Capacitación específica ' + i + '" placeholder="Indicá en qué necesitás capacitarte">' +
      (i > 1 ? '<button type="button" class="boton-quitar" aria-label="Quitar la capacitación ' + i + '">' + ICONO_QUITAR + '</button>' : '') + '</div>');
    actualizarLista();
  }
  function actualizarLista() {
    $$('.lista-textos__fila', lista).forEach(function (f, i) {
      f.querySelector('.lista-textos__num').textContent = i + 1;
      f.querySelector('input').setAttribute('aria-label', 'Capacitación específica ' + (i + 1));
      var b = f.querySelector('.boton-quitar');
      if (b) b.setAttribute('aria-label', 'Quitar la capacitación ' + (i + 1));
    });
    botonAgregar.hidden = lista.children.length >= MAX_ESPECIFICAS;
  }
  botonAgregar.addEventListener('click', function () {
    filaTexto();
    lista.lastElementChild.querySelector('input').focus();
  });
  lista.addEventListener('click', function (e) {
    var b = e.target.closest('.boton-quitar');
    if (!b) return;
    lista.removeChild(b.closest('.lista-textos__fila'));
    actualizarLista();
    lista.dispatchEvent(new Event('input', { bubbles: true }));
  });
  filaTexto();

  /* ---------- Borrador: rearmar campos dinámicos antes de cargar valores ---- */
  doc.addEventListener('encuesta:restaurar', function (e) {
    var esp = [].concat(e.detail.p19_1_especificas || []);
    while (lista.children.length < Math.min(Math.max(esp.length, 1), MAX_ESPECIFICAS)) filaTexto();
  });
  doc.addEventListener('encuesta:restaurado', cargarCabecera);
})();
