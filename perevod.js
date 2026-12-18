/* Перевод надписей, которые зашиты в код шаблона по-английски.
   Тексты сайта (sajt.js) уже на нужном языке; здесь только интерфейс шаблона.
   Подключается до main.js / park.js / car.js. Для английской версии ничего не делает. */
(function () {
  var L = window.SAJT && window.SAJT.lang;
  if (!L || L === 'en') return;

  var SLOVAR = {
    da: {
      'Overview': 'Oversigt', 'Our cars': 'Vores biler', 'About': 'Om os', 'Book now': 'Book nu', 'Book': 'Book', 'Call': 'Ring', 'Details': 'Detaljer',
      'Home': 'Forside', 'cars': 'biler', 'car': 'bil', 'Cars': 'Biler', 'All types': 'Alle typer', 'Any body': 'Alle karrosserier', 'Body type': 'Karrosseri',
      'Sort': 'Sortér', 'By type': 'Efter type', 'Cheapest first': 'Billigste først', 'Most expensive first': 'Dyreste først', 'Showing': 'Viser',
      'per day from': 'pr. dag fra', 'Per day from': 'Pr. dag fra', 'per day': 'pr. dag', 'Calculate': 'Beregn', 'Calculate and book': 'Beregn og book',
      'Specifications': 'Specifikationer', 'Price and booking': 'Pris og booking', 'When': 'Hvornår', 'Where': 'Hvor', 'Pick-up': 'Udlevering', 'Drop-off': 'Aflevering',
      'Pick-up location': 'Udleveringssted', 'Drop-off location': 'Afleveringssted', 'Pick-up address': 'Udleveringsadresse', 'Drop-off address': 'Afleveringsadresse',
      'Enter the address where to bring the car': 'Skriv adressen, hvor bilen skal leveres', 'Extras': 'Tilvalg', 'Contact details': 'Kontaktoplysninger',
      'Name': 'Navn', 'Phone': 'Telefon', 'E-mail, if you like': 'E-mail, hvis du vil', 'Comment': 'Kommentar', 'Your name': 'Dit navn', 'Flight number, requests': 'Flynummer, ønsker',
      'Rental,': 'Leje,', 'days': 'dage', 'day': 'dag', 'Pick-up and drop-off': 'Udlevering og aflevering', 'free': 'gratis', ', free': ', gratis', 'none': 'ingen', 'Total': 'I alt',
      'Or message us, or call': 'Eller skriv til os eller ring', 'Or message us': 'Eller skriv til os', 'Message us': 'Skriv til os',
      'Drop-off must be later than pick-up': 'Aflevering skal være senere end udlevering',
      'Enter your name and phone so we can confirm the booking': 'Skriv dit navn og telefonnummer, så vi kan bekræfte bookingen',
      'Request ready': 'Forespørgslen er klar', 'Sending request': 'Sender forespørgsel', 'Edit request': 'Ret forespørgsel',
      'The request was not sent. Message us or call, and we will book it manually.': 'Forespørgslen blev ikke sendt. Skriv eller ring til os, så booker vi manuelt.',
      'We do not have this car': 'Vi har ikke denne bil', 'All cars': 'Alle biler', 'Similar cars': 'Lignende biler', 'In the car': 'I bilen',
      'Deposit during rental': 'Depositum under lejen', 'No cars match these filters. Remove one of them.': 'Ingen biler passer til filtrene. Fjern et af dem.',
      'From': 'Fra', 'Selected car': 'Valgt bil', 'Previous car': 'Forrige bil', 'Next car': 'Næste bil', 'Previous photo': 'Forrige foto', 'Next photo': 'Næste foto',
      'To home page': 'Til forsiden', 'Main menu': 'Hovedmenu', 'Menu': 'Menu', 'Main screen': 'Forside', 'Car models in our fleet': 'Bilmodeller i vores flåde',
      'Filters': 'Filtre', 'Type': 'Type', 'Navigation': 'Navigation', 'Pick-up date': 'Udleveringsdato', 'Pick-up time': 'Udleveringstid', 'Drop-off date': 'Afleveringsdato', 'Drop-off time': 'Afleveringstid',
      '1-3 days': '1-3 dage', '4-14 days': '4-14 dage', '15-29 days': '15-29 dage', '30+ days': '30+ dage'
    },
    es: {
      'Overview': 'Inicio', 'Our cars': 'Nuestros coches', 'About': 'Sobre nosotros', 'Book now': 'Reservar', 'Book': 'Reservar', 'Call': 'Llamar', 'Details': 'Detalles',
      'Home': 'Inicio', 'cars': 'coches', 'car': 'coche', 'Cars': 'Coches', 'All types': 'Todos', 'Any body': 'Cualquier carrocería', 'Body type': 'Carrocería',
      'Sort': 'Ordenar', 'By type': 'Por tipo', 'Cheapest first': 'Más baratos primero', 'Most expensive first': 'Más caros primero', 'Showing': 'Mostrando',
      'per day from': 'por día desde', 'Per day from': 'Por día desde', 'per day': 'por día', 'Calculate': 'Calcular', 'Calculate and book': 'Calcular y reservar',
      'Specifications': 'Características', 'Price and booking': 'Precio y reserva', 'When': 'Cuándo', 'Where': 'Dónde', 'Pick-up': 'Recogida', 'Drop-off': 'Devolución',
      'Pick-up location': 'Lugar de recogida', 'Drop-off location': 'Lugar de devolución', 'Pick-up address': 'Dirección de recogida', 'Drop-off address': 'Dirección de devolución',
      'Enter the address where to bring the car': 'Escribe la dirección donde llevar el coche', 'Extras': 'Extras', 'Contact details': 'Datos de contacto',
      'Name': 'Nombre', 'Phone': 'Teléfono', 'E-mail, if you like': 'Email, si quieres', 'Comment': 'Comentario', 'Your name': 'Tu nombre', 'Flight number, requests': 'Número de vuelo, peticiones',
      'Rental,': 'Alquiler,', 'days': 'días', 'day': 'día', 'Pick-up and drop-off': 'Recogida y devolución', 'free': 'gratis', ', free': ', gratis', 'none': 'ninguno', 'Total': 'Total',
      'Or message us, or call': 'O escríbenos o llámanos', 'Or message us': 'O escríbenos', 'Message us': 'Escríbenos',
      'Drop-off must be later than pick-up': 'La devolución debe ser posterior a la recogida',
      'Enter your name and phone so we can confirm the booking': 'Escribe tu nombre y teléfono para que podamos confirmar la reserva',
      'Request ready': 'Solicitud lista', 'Sending request': 'Enviando solicitud', 'Edit request': 'Editar solicitud',
      'The request was not sent. Message us or call, and we will book it manually.': 'La solicitud no se ha enviado. Escríbenos o llámanos y la reservaremos manualmente.',
      'We do not have this car': 'No tenemos este coche', 'All cars': 'Todos los coches', 'Similar cars': 'Coches similares', 'In the car': 'En el coche',
      'Deposit during rental': 'Fianza durante el alquiler', 'No cars match these filters. Remove one of them.': 'Ningún coche coincide con estos filtros. Quita alguno.',
      'From': 'Desde', 'Selected car': 'Coche seleccionado', 'Previous car': 'Coche anterior', 'Next car': 'Coche siguiente', 'Previous photo': 'Foto anterior', 'Next photo': 'Foto siguiente',
      'To home page': 'A la página de inicio', 'Main menu': 'Menú principal', 'Menu': 'Menú', 'Main screen': 'Inicio', 'Car models in our fleet': 'Modelos de nuestra flota',
      'Filters': 'Filtros', 'Type': 'Tipo', 'Navigation': 'Navegación', 'Pick-up date': 'Fecha de recogida', 'Pick-up time': 'Hora de recogida', 'Drop-off date': 'Fecha de devolución', 'Drop-off time': 'Hora de devolución',
      '1-3 days': '1-3 días', '4-14 days': '4-14 días', '15-29 days': '15-29 días', '30+ days': '30+ días'
    }
  }[L];

  var locale = { da: 'da-DK', es: 'es-ES' }[L];
  var NED = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var ned = function (i) { return new Date(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: 'short' }).replace('.', ''); };
  var mes = function (i) { return new Date(2023, i, 15).toLocaleDateString(locale, { month: 'long' }); };

  /* надписи с числами и названиями: «Book for €72», «Photo 3», «Sat 19 December, 10:00» */
  var SHABLONY = [
    [/^Book for (.+)$/, { da: 'Book for $1', es: 'Reservar por $1' }],
    [/^Photo (\d+)$/, { da: 'Foto $1', es: 'Foto $1' }],
    [/^(.+), photo (\d+)$/, { da: '$1, foto $2', es: '$1, foto $2' }],
    [/^Message us on (.+)$/, { da: 'Skriv til os på $1', es: 'Escríbenos por $1' }],
    [/^Car not found, (.+)$/, { da: 'Bilen findes ikke, $1', es: 'Coche no encontrado, $1' }],
    [/^(.+), free$/, { da: '$1, gratis', es: '$1, gratis' }],
    [/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat) (\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December)(.*)$/, function (m, d, n, mo, rest) {
      return ned(NED.indexOf(d)) + ' ' + n + (L === 'es' ? ' de ' : '. ') + mes(MES.indexOf(mo)) + rest;
    }]
  ];

  function perevesti(s) {
    var t = s.trim();
    if (!t) return null;
    var r = SLOVAR[t];
    if (r == null) {
      for (var i = 0; i < SHABLONY.length; i++) {
        var p = SHABLONY[i];
        if (p[0].test(t)) { r = typeof p[1] === 'function' ? t.replace(p[0], p[1]) : t.replace(p[0], p[1][L]); break; }
      }
    }
    if (r == null || r === t) return null;
    return s.replace(t, r);
  }

  var ATR = ['placeholder', 'aria-label', 'title', 'alt'];
  function obrabotat(node) {
    if (node.nodeType === 3) {
      if (node.parentElement && node.parentElement.closest('.dop,script,style')) return;
      var r = perevesti(node.nodeValue);
      if (r != null) node.nodeValue = r;
      return;
    }
    if (node.nodeType !== 1 || node.closest('.dop')) return;
    ATR.forEach(function (a) {
      var v = node.getAttribute(a);
      if (v) { var r = perevesti(v); if (r != null) node.setAttribute(a, r); }
    });
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) obrabotat(n);
      else if (!n.closest('.dop')) ATR.forEach(function (a) {
        var v = n.getAttribute(a);
        if (v) { var r = perevesti(v); if (r != null) n.setAttribute(a, r); }
      });
    }
  }

  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'characterData') obrabotat(m.target);
      else if (m.type === 'attributes') obrabotat(m.target);
      else m.addedNodes.forEach(obrabotat);
    });
    var tt = perevesti(document.title);
    if (tt != null) document.title = tt;
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATR });
})();
