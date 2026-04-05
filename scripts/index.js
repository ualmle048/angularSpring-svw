const cheerio = require('cheerio');
const fetch = require('node-fetch'); 
const fs = require('fs');

cultivos = [];

init();

async function getSimplePage(webpage) {
  const web = await fetch(webpage);
  return await web.text();
}

function limpiarTexto(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function normalizarTitulo(texto) {
  return limpiarTexto(texto).replace(/\[editar\]/gi, '');
}

function normalizarEstacion(texto) {
  return normalizarTitulo(texto)
    .toLowerCase()
    .replace(/^cultivos de\s+/, '')
    .trim();
}

function indiceColumna(encabezados, patron) {
  return encabezados.findIndex((h) => patron.test(h));
}

function extraerPrecioOro(textoVenta) {
  const match = textoVenta.match(/\d+(?:[.,]\d+)?\s*o/i);
  return match ? match[0].replace(/\s+/g, '') : '';
}

function extraerUltimoNumero(textoCosecha) {
  const valores = (textoCosecha.match(/\d+(?:[.,]\d+)?/g) || []).map((v) => v.replace(',', '.'));
  return valores.length ? valores[valores.length - 1] : '';
}

function extraerTotalDias(textoCosecha) {
  const match = textoCosecha.match(/total\s*:\s*(\d+)/i);
  return match ? match[1] : '';
}

function extraerTotalDiasTabla($, tablaCultivo) {
  let total = '';

  $(tablaCultivo)
    .find('td')
    .each((_, td) => {
      if (total) return;
      const texto = limpiarTexto($(td).text());
      const match = texto.match(/total\s*:\s*(\d+)\s*d[ií]as?/i);
      if (match) {
        total = match[1];
      }
    });

  return total;
}

function limpiarSemilla(texto) {
  const limpio = limpiarTexto(texto);
  if (!limpio) return '';

  const patronTienda = /\b(Pierre'?s|MercaJoja|Oasis|Festival del huevo|Carro Ambulante|Duende del polvo|Comerciante isleño|Sr\.?\s*Qi)\b/i;
  const matchTienda = limpio.match(patronTienda);
  let semilla = matchTienda ? limpio.slice(0, matchTienda.index) : limpio;

  semilla = semilla.replace(/^(.+?)\s+\1(?=[:\s]|$)/i, '$1');
  semilla = semilla.split(/:\s*(?:Gratis|data-sort-value|\d+o|Fragmento|Moneda|Gema|\d+)/i)[0];

  return semilla.replace(/[:\-–—\s]+$/, '').trim();
}

function excluirTabla(estacion, nombre) {
  const esHistorial = /historial/i.test(estacion);
  const esSemillasVariadasEspecial = /cultivos especiales/i.test(estacion) && /semillas variadas/i.test(nombre);
  return esHistorial || esSemillasVariadasEspecial;
}

async function imprimirCultivos() {
  fs.writeFileSync('cultivos.json', JSON.stringify(this.cultivos, null, 2), 'utf-8');
  console.log(`JSON generado`);
}

async function init() {
  const html = await getSimplePage('https://es.stardewvalleywiki.com/Cultivos');
  const $ = cheerio.load(html);
  this.cultivos = [];

    const tabla = $('.wikitable');

    tabla.each((index,element) => {
      const estacion = normalizarEstacion($(element).prevAll('h2').first().text());
      if (!estacion || estacion.includes('lo básico')) return;

      const nombre = normalizarTitulo($(element).prevAll('h3').first().text());
      if (!nombre) return;
      if (excluirTabla(estacion, nombre)) return;

      const tablaLimpia = $(element).clone();
      tablaLimpia.find('style,script').remove();

      const encabezados = tablaLimpia
        .find('tr')
        .first()
        .children('th')
        .map((_, th) => normalizarTitulo($(th).text()).toLowerCase())
        .get();
      if (!encabezados.length) return;

      const primeraFilaDatos = tablaLimpia
        .find('tr')
        .filter((_, tr) => $(tr).children('td').length > 0)
        .first();
      const tds = primeraFilaDatos.children('td');
      if (tds.length === 0) return;

      const indiceSemilla = indiceColumna(encabezados, /(semillas|semilla|brote|bulbo|kit)/);
      const indiceCosecha = indiceColumna(encabezados, /^cosecha$/);
      const indiceVenta = indiceColumna(encabezados, /^venta$/);

      const semilla = limpiarSemilla(limpiarTexto($(tds[Math.max(indiceSemilla, 0)]).text()));

      const celdaCosecha = indiceCosecha >= 0 ? $(tds[indiceCosecha]) : $();
      const cosechaTexto = limpiarTexto(celdaCosecha.text());
      const cosechaAlt = limpiarTexto(
        celdaCosecha
          .find('img')
          .map((_, img) => img.attribs?.alt || '')
          .get()
          .join(' ')
      );

      const cosechaRaw = `${cosechaTexto} ${cosechaAlt}`.trim();
      const totalDias = extraerTotalDiasTabla($, tablaLimpia) || extraerTotalDias(cosechaRaw) || extraerUltimoNumero(cosechaRaw);
      const tiempo_crecimiento = totalDias ? `${totalDias} días` : '';

      const ventaRaw = limpiarTexto($(tds[indiceVenta >= 0 ? indiceVenta : Math.max(tds.length - 3, 0)]).text());
      const precio_venta = extraerPrecioOro(ventaRaw) || ventaRaw;
      if (!precio_venta) return;

      const cultivoData = {
        estacion,
        nombre,
        semilla,
        tiempo_crecimiento,
        precio_venta
      };

      this.cultivos.push(cultivoData);
    });

  await imprimirCultivos();
}
