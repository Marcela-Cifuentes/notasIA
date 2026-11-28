/**
 * Consulta de notas · Inteligencia Artificial SN2 · Unilibre
 * Va pegado en Extensiones > Apps Script de la hoja de cálculo que tiene
 * las pestañas "notas" y "final".
 * Implementar > Nueva implementación > Aplicación web
 *   Ejecutar como: Yo   ·   Quién tiene acceso: Cualquier persona
 */

const CURSO = 'Inteligencia Artificial SN2 · Tercer corte';

function doGet(e) {
  const ced = String((e && e.parameter && e.parameter.cedula) || '').replace(/\D/g, '');
  let res;
  if (ced.length < 5) {
    res = { ok: false, msg: 'Escribe tu número de cédula completo, sin puntos.' };
  } else {
    res = buscar_(ced);
  }
  return ContentService.createTextOutput(JSON.stringify(res))
    .setMimeType(ContentService.MimeType.JSON);
}

function buscar_(ced) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const datos = ss.getSheetByName('notas').getDataRange().getValues();
  const filas = datos.slice(1).filter(r => String(r[0]).replace(/\D/g, '') === ced);
  if (!filas.length) {
    return { ok: false, msg: 'No encontramos esa cédula en el curso. Revisa el número o escríbele a la profesora.' };
  }
  filas.sort((a, b) => a[2] - b[2]);
  const out = {
    ok: true,
    curso: CURSO,
    nombre: filas[0][1],
    actividades: filas.map(r => ({ actividad: r[3], nota: num_(r[4]), retro: String(r[5] || '') })),
    final: null
  };
  const hf = ss.getSheetByName('final');
  if (hf) {
    const f = hf.getDataRange().getValues().slice(1)
      .find(r => String(r[0]).replace(/\D/g, '') === ced);
    if (f && f[1] !== '' && f[1] !== null) {
      out.final = { nota: num_(f[1]), comentario: String(f[2] || '') };
    }
  }
  return out;
}

function num_(v) {
  if (v === '' || v === null) return null;
  const n = Number(String(v).replace(',', '.'));
  return isNaN(n) ? null : Math.round(n * 100) / 100;
}

