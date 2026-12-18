/* ВСЁ СОДЕРЖАНИЕ САЙТА ЗДЕСЬ. Остальные файлы шаблона не менять.
   Тексты взяты с oricosta.com (английская и датская версии).
   Язык выбирается по адресу: / — английский, /da/ — датский, /es/ — испанский. */

/* Папка media рядом с этим файлом: пути работают с любой страницы */
var M = document.currentScript.src.replace(/sajt\.js[^/]*$/, '') + 'media/';
var MV = '?v=5';
var LANG = (location.pathname.match(/\/(da|es)\//) || [])[1] || 'en';

/* ---------- Общее для всех языков ---------- */

/* Цены с oricosta.com: [в день, в неделю, минимальная стоимость аренды] */
var CENY = {
  small:     { red: [22, 154, 110], green: [26, 182, 130], blue: [32, 224, 160] },
  medium:    { red: [24, 168, 120], green: [30, 210, 150], blue: [38, 266, 190] },
  family:    { red: [28, 196, 140], green: [34, 238, 170], blue: [42, 294, 210] },
  automatic: { red: [28, 196, 140], green: [34, 238, 170], blue: [42, 294, 210] }
};

/* Календарь сезонов с oricosta.com (2-е полугодие 2026 — 2-е полугодие 2027) */
var PERIODY = [
  ['2026-07-01', '2026-09-30', 'blue'],
  ['2026-10-01', '2026-11-15', 'green'],
  ['2026-11-16', '2026-12-20', 'red'],
  ['2026-12-21', '2027-01-03', 'green'],
  ['2027-01-04', '2027-03-14', 'red'],
  ['2027-03-15', '2027-06-06', 'green'],
  ['2027-06-07', '2027-09-26', 'blue'],
  ['2027-09-27', '2027-11-14', 'green'],
  ['2027-11-15', '2027-12-19', 'red'],
  ['2027-12-20', '2027-12-31', 'green']
];

/* Долгосрочная аренда, 1 сентября 2026 — 30 апреля 2027, цены на 1–6 месяцев */
var DOLGO = {
  s: '2026-09-01', po: '2027-04-30', depozit: 200,
  srazu: { small: [450, 840, 1170, 1440, 1650, 1800], medium: [540, 960, 1350, 1680, 1950, 2160], family: [660, 1200, 1620, 2040, 2250, 2520] },
  pomesyachno: { small: [450, 420, 360, 300, 240, 180], medium: [540, 450, 420, 360, 300, 240], family: [660, 570, 450, 450, 300, 240] }
};

var FOTO = {
  small: ['fiat-punto', 'fiat', 'citroen-c3'],
  medium: ['ford-focus', 'citroen-xsara-1', 'peugeot-307', 'ford-focus-blue', 'red-ford-focus', 'citroen-c4', 'ford-focus-4377'],
  family: ['seat-ibiza-1', 'ford-c-max', 'ford-focus-1-1'],
  automatic: ['ford-focus-4701', 'ford-focus-blaa-1', 'peugeot-7-personer', 'ford-focus-1-1']
};
var MODELI = {
  small: 'Citroën C3, Fiat Panda, Fiat Punto',
  medium: 'Citroën Xsara, Peugeot 307, Ford Focus, Citroën C4',
  family: 'Seat Ibiza, Ford C-Max, Ford Focus',
  automatic: 'Ford Focus, Peugeot'
};
var RYAD = [['family', 'seat-ibiza-1'], ['small', 'fiat-punto'], ['medium', 'red-ford-focus'], ['automatic', 'ford-focus-4701'], ['small', 'fiat']];

/* Авторы фотографий машин (Wikimedia Commons): файл, модель, автор, лицензия, ссылка на лицензию, страница файла */
var AVTORY = [
  ['citroen-c3', 'Citroën C3', 'Rudolf Stricker', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Citroen_C3_front_20071129.jpg'],
  ['fiat', 'Fiat Panda', 'Pava', 'CC BY-SA 3.0 it', 'https://creativecommons.org/licenses/by-sa/3.0/it/', 'https://commons.wikimedia.org/wiki/File:%22_13_-_ITALY_-_Fiat_Panda_melanzana.jpg'],
  ['fiat-punto', 'Fiat Punto', 'Corvettec6r', 'CC0', 'https://creativecommons.org/publicdomain/zero/1.0/', 'https://commons.wikimedia.org/wiki/File:Fiat_Punto_2012_5-door.JPG'],
  ['citroen-c4', 'Citroën C4', 'Fabien1309', 'CC BY-SA 2.0 fr', 'https://creativecommons.org/licenses/by-sa/2.0/fr/', 'https://commons.wikimedia.org/wiki/File:Citroen_c4_face.jpg'],
  ['citroen-xsara-1', 'Citroën Xsara Picasso', 'M 93', 'Public domain', '', 'https://commons.wikimedia.org/wiki/File:Citro%C3%ABn_Xsara_Picasso_20090221_front.jpg'],
  ['peugeot-307', 'Peugeot 307', 'Navigator84', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Peugeot_307_hatch_facelift_China_2012-04-15.JPG'],
  ['ford-focus', 'Ford Focus', 'M 93', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Ford_Focus_II_(2004-2008)_front_MJ.JPG'],
  ['ford-focus-blue', 'Ford Focus', 'Vauxford', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:2005_Ford_Focus_Ghia_1.6_Front.jpg'],
  ['ford-focus-4377', 'Ford Focus', 'M 93', 'Attribution only', 'https://commons.wikimedia.org/wiki/Template:Attribution', 'https://commons.wikimedia.org/wiki/File:Ford_Focus_II_front_20091212.jpg'],
  ['red-ford-focus', 'Ford Focus', 'Navigator84', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Ford_Focus_II_sedan_2_China_2012-08-09.JPG'],
  ['seat-ibiza-1', 'Seat Ibiza ST', 'Thomas doerfer', 'CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/', 'https://commons.wikimedia.org/wiki/File:Seat_Ibiza_6J_ST_1.4_Style_Candywei%C3%9F.JPG'],
  ['ford-c-max', 'Ford C-Max', 'M 93', 'CC BY-SA 3.0 de', 'https://creativecommons.org/licenses/by-sa/3.0/de/', 'https://commons.wikimedia.org/wiki/File:Ford_C-Max_1.6_EcoBoost_Titanium_(II)_%E2%80%93_Frontansicht,_8._Mai_2011,_Velbert.jpg'],
  ['ford-focus-1-1', 'Ford Focus', 'Rudolf Stricker', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Ford_Focus_front_20071228.jpg'],
  ['ford-focus-4701', 'Ford Focus', 'Markus Säynevirta', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://commons.wikimedia.org/wiki/File:Ford_Focus_II_1.6_Ghia_4d_A_(NGL-850)_in_Haukilahti,_Espoo_(September_2019,_3).jpg'],
  ['ford-focus-blaa-1', 'Ford Focus', 'Rudolf Stricker', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/', 'https://commons.wikimedia.org/wiki/File:Ford_Focus_2_front_20071106.jpg'],
  ['peugeot-7-personer', 'Peugeot 308 SW', 'M 93', 'Attribution only', 'https://commons.wikimedia.org/wiki/Template:Attribution', 'https://commons.wikimedia.org/wiki/File:Peugeot_308_SW_20090614_front.JPG']
];

/* ---------- Тексты по языкам ---------- */

var TEKST = {
  en: {
    chto: 'car rental in Orihuela Costa and Alicante airport',
    pochta: 'carrental@oricosta.com',
    chasy: 'Pick-up and delivery 24/7, 365 days a year',
    klassy: { small: 'Small car', medium: 'Medium car', family: 'Family car', automatic: 'Automatic car' },
    opis: {
      small: 'Citroën C3, Fiat Panda or Fiat Punto.',
      medium: 'Citroën Xsara, Peugeot 307, Ford Focus or Citroën C4.',
      family: 'Seat Ibiza, Ford C-Max or Ford Focus.',
      automatic: 'Ford Focus or Peugeot with automatic gearbox.'
    },
    gear: 'Automatic',
    specs: [['Insurance', 'All inclusive, no deductible'], ['Deposit', 'No deposit'], ['Credit card', 'No hold on your card'], ['Extra driver', 'Free'], ['Minimum rental', '4 days']],
    mesta: ['Alicante airport', 'Punta Prima / Playa Flamenca'],
    opcii: [['seat-small', 'Child seat 76–105 cm (max €50 per rental)'], ['seat-big', 'Child seat 100–150 cm (max €50 per rental)']],
    teksty: {
      nav: { ghost: 'Overview', fleet: 'Our cars', service: 'About' },
      reserve: 'Book now',
      heroPill: 'Orihuela Costa and Alicante airport',
      heroDesc: 'Your car is waiting at Alicante airport or in Punta Prima. All inclusive: no deposit and no hold on your credit card.',
      heroGhost: 'No deposit',
      heroMain: ['Rent a car', 'the easy way'],
      about: 'We do all the paperwork by email before you arrive in Alicante. No waiting, no questions about insurance, deposit or excess. You only collect the key.',
      words: 'All inclusive: no deductible, no deposit, no hold on your credit card. Choose your car.',
      specs: 'Details',
      perDay: 'Per day from',
      order: 'Book',
      call: 'Call',
      park: 'Pick a car type. Prices depend on the season, and the minimum rental is 4 days.',
      usloviya: 'All inclusive: no deductible, no deposit, no hold on your credit card. Free extra driver, cleaning, transfer, roadside assistance and replacement car. Free cancellation up to 8 days before the rental starts. Drop-off at a different location than pick-up costs €50.',
      sutki: 'The calculator shows the red period price. Green and blue periods cost more, and a minimum rental price applies: see the season prices below. Minimum rental is 4 days; for shorter rentals, contact us.'
    },
    info: {
      menu: 'Prices',
      vkl: { h: 'Everything is included', lead: 'All our cars are all inclusive, so there are no extra costs on arrival. They are not new cars, but they are well maintained, and safety is our first priority.' },
      vklSpisok: [
        'Legally registered and insured for car rental', 'Free transfer', 'Free cleaning', 'Free extra driver',
        'Free and fast delivery 24/7', 'Free roadside assistance', 'Free replacement car',
        'Free cancellation up to 8 days before', 'No deductible', 'Secure payment by link or card',
        'No deposit', 'No hold on credit cards', 'VAT included', 'Free email support', 'Free telephone support'
      ],
      ceny: { h: 'Prices by season', lead: 'The price depends on the period of your rental. The minimum rental is 4 days; for shorter rentals, contact us for a price.', den: 'day', nedelya: 'week', min: 'Minimum rental price', klass: 'Car type' },
      sezony: { red: 'Red period', green: 'Green period', blue: 'Blue period' },
      kalendar: { h: 'Season calendar', seychas: 'Now' },
      dolgo: {
        h: 'Long-term rental', period: 'Valid from {s} to {po}.',
        srazu: 'Payment up front', pomesyachno: 'Monthly payment plan', mes: ['1 month', '2 months', '3 months', '4 months', '5 months', '6 months'],
        klassy: { small: 'Small car', medium: 'Medium car', family: 'Family or automatic car' },
        prim: ['All prices are in euros and include VAT.', 'Unlimited mileage included.', 'Insurance with excess included.', 'Deposit: €{d}.', 'The agreement can always be cancelled at the end of a month, without a fee.'],
        knopka: 'Ask about long-term rental', zapros: 'Hello! I would like to ask about long-term car rental.'
      },
      znat: { h: 'Good to know' },
      razdely: [
        { h: 'Pick-up and drop-off', p: [
          'You can collect the car at Alicante airport or in Punta Prima / Playa Flamenca.',
          'Our cars are parked at a parking company at the airport. They pick you up at the airport on arrival and are open 24/7, 365 days a year, at no extra cost.',
          'Returning the car to a different location than the pick-up location costs €50.'
        ] },
        { h: 'Child seats', p: [
          'Child seat 76–105 cm or 100–150 cm: €5 per day, max €50 per rental.',
          'Children’s booster cushion: free. Ask for it in your booking.'
        ] },
        { h: 'Rental conditions', p: [
          'The car is delivered with fuel and must be returned with approximately the same amount of fuel.',
          'The car may not be driven by persons under the age of 25.',
          'The driver must always hold a valid driving licence and be sober. The alcohol limit in Spain is 0.2‰.',
          'Smoking and transporting building materials or garden waste are not allowed in the car. Extra cleaning because of this, gross dirt, spilled drinks and similar is billed at €100.',
          'Driving out of Spain is not allowed without additional insurance of €150.',
          'Loss of the car key is billed at €300.',
          'The renter pays for fuel, parking, road tax, airport tax, and speeding and parking fines. Fines are forwarded to the renter by email.',
          'Damage to the car is paid by the renter if it is caused by illegal parking.',
          'If the car is parked illegally and removed or impounded by the authorities, the renter pays €1000 for collection, and no rent or replacement car is refunded for that period.',
          'The rental price includes insurance of the car without excess.',
          'In case of a puncture, the renter pays for the repair, or a new tyre if the workshop finds that the tyre cannot be repaired.',
          'By paying the rent, you accept our rental conditions. The full rent is refunded if you cancel no later than 8 days before the rental starts. If you cancel later, €50 is withheld; if you cancel less than 24 hours before, €100 is withheld. For all bank transfers, a €25 bank transfer fee is withheld.'
        ], tabl: [['Impounded car', '€1000'], ['Driving outside Spain', '€150'], ['Lost key', '€300'], ['Extra cleaning', '€100']] },
        { h: 'Accidents and roadside assistance', p: [
          'Traffic accidents, collisions and emergencies: always call 112. The police decide the case on the spot and fill in the damage report from the glove compartment; you receive a copy.',
          'If the car has a mechanical defect, call roadside assistance: +34 914 522 912. You will hear a long automatic message in Spanish; if you do not speak Spanish, wait 2–3 minutes for an English-speaking employee.',
          'Oricosta cannot help you directly in this situation: roadside assistance needs YOUR phone number to find you. They send an SMS or WhatsApp when help is on the way, and you can follow the rescue vehicle live on your phone.',
          'Tell roadside assistance how many people are in the car. Put on the 2 yellow vests from the car before you get out, and mark the car with the 2 warning triangles.',
          'If the car cannot be fixed on the spot, it must be taken to Autofix, C. Antonio Ruiz Coves 8, 03183 Torrevieja, Alicante.',
          'Please tell us about the incident and whether you need another car: +34 602 223 981 or carrental@oricosta.com.'
        ] },
        { h: 'About Oricosta', p: [
          'Oricosta.com was founded in 2022. It is a Danish-owned car rental company with cars in Alicante and Punta Prima.',
          'We don’t want to be like the others, so we call our customers guests. We want to be more flexible and make renting a car easier and faster.',
          'The company is online and has no physical office, so we do all the paperwork together by email before you arrive in Alicante. On arrival you skip the waiting and the questions about insurance, deposit, excess and credit card holds. You only collect the key.',
          'We just want you to start your holiday as soon as possible. Kind regards, team oricosta.com'
        ] }
      ],
      podval: { kontakt: 'Contact', adres: 'Address', telefon: 'Phone', pochta: 'Email', pomosh: 'Roadside assistance', avariya: 'Accidents and emergencies' },
      usl: { nav: 'Terms & conditions', h: 'Terms & conditions', lead: 'These conditions apply to every rental with Oricosta.com. By paying the rent, you accept them.', ceny: 'Fees', fb: 'Facebook' },
      foto: { nav: 'Photo credits', h: 'Photo credits', lead: 'The cars in the photos are the same makes and models as in our fleet, but not our own cars: the pictures are for illustration. Your car may be a different colour or version. All photos come from Wikimedia Commons under free licences.', izm: 'Changes: background replaced with a studio backdrop, number plate covered. The edited images are shared under the same licence as the original.', avtor: 'Photo', lic: 'Licence', ist: 'Source' },
      yazyk: 'Language'
    }
  },

  da: {
    chto: 'biludlejning i Orihuela Costa og Alicante lufthavn',
    pochta: 'billeje@oricosta.com',
    chasy: 'Udlevering og aflevering 24/7, 365 dage om året',
    klassy: { small: 'Lille bil', medium: 'Mellem bil', family: 'Familiebil', automatic: 'Automatgear' },
    opis: {
      small: 'Citroën C3, Fiat Panda eller Fiat Punto.',
      medium: 'Citroën Xsara, Peugeot 307, Ford Focus eller Citroën C4.',
      family: 'Seat Ibiza, Ford C-Max eller Ford Focus.',
      automatic: 'Ford Focus eller Peugeot med automatgear.'
    },
    gear: 'Automatgear',
    specs: [['Forsikring', 'All inclusive, ingen selvrisiko'], ['Depositum', 'Intet depositum'], ['Kreditkort', 'Ingen spærring på kort'], ['Ekstra chauffør', 'Gratis'], ['Minimumsleje', '4 dage']],
    mesta: ['Alicante lufthavn', 'Punta Prima / Playa Flamenca'],
    opcii: [['seat-small', 'Barnestol 76–105 cm (maks. 50 € pr. leje)'], ['seat-big', 'Barnestol 100–150 cm (maks. 50 € pr. leje)']],
    teksty: {
      nav: { ghost: 'Oversigt', fleet: 'Vores biler', service: 'Om os' },
      reserve: 'Book nu',
      heroPill: 'Orihuela Costa og Alicante lufthavn',
      heroDesc: 'Din bil venter i Alicante lufthavn eller i Punta Prima. All inclusive: intet depositum og ingen spærring på dit kreditkort.',
      heroGhost: 'Intet depositum',
      heroMain: ['Lej en bil', 'på den nemme måde'],
      about: 'Vi klarer alt papirarbejdet på email inden ankomst til Alicante. Ingen ventetid, ingen spørgsmål om forsikring, depositum eller selvrisiko. Du skal kun have nøglen udleveret.',
      words: 'All inclusive: ingen selvrisiko, intet depositum, ingen spærring på kreditkort. Vælg din bil.',
      specs: 'Detaljer',
      perDay: 'Pr. dag fra',
      order: 'Book',
      call: 'Ring',
      park: 'Vælg biltype. Prisen afhænger af sæsonen, og minimumslejen er 4 dage.',
      usloviya: 'All inclusive: ingen selvrisiko, intet depositum, ingen spærring på kreditkort. Gratis ekstra chauffør, rengøring, transfer, vejhjælp og erstatningsbil. Fri afbestilling indtil 8 dage før lejen starter. Aflevering et andet sted end udlevering koster 50 €.',
      sutki: 'Beregneren viser prisen i rød periode. Grøn og blå periode koster mere, og der gælder en minimumslejepris: se sæsonpriserne nedenfor. Minimumslejen er 4 dage; kontakt os ved kortere leje.'
    },
    info: {
      menu: 'Priser',
      vkl: { h: 'Alt er inkluderet', lead: 'Alle vores biler er med all inclusive, så der kommer ingen ekstra udgifter ved ankomst. Det er ikke nye biler, men de er super vedligeholdte, og sikkerheden er vores første prioritet.' },
      vklSpisok: [
        'Indregistreret og forsikret til biludlejning', 'Gratis transfer', 'Gratis rengøring', 'Gratis ekstra chauffør',
        'Gratis og hurtig udlevering 24/7', 'Fri vejhjælp', 'Fri erstatningsbil',
        'Fri afbestilling indtil 8 dage før', 'Ingen selvrisiko', 'Sikker betaling via betalingslink eller kort',
        'Intet depositum', 'Ingen spærring på kort', 'Moms er inkluderet', 'Fri email-support', 'Fri telefonsupport'
      ],
      ceny: { h: 'Sæsonpriser', lead: 'Prisen afhænger af perioden for din leje. Minimumslejen er 4 dage; kontakt os for pris ved kortere leje.', den: 'dag', nedelya: 'uge', min: 'Minimumslejepris', klass: 'Biltype' },
      sezony: { red: 'Rød periode', green: 'Grøn periode', blue: 'Blå periode' },
      kalendar: { h: 'Sæsonkalender', seychas: 'Nu' },
      dolgo: {
        h: 'Langtidsleje', period: 'Gælder fra {s} til {po}.',
        srazu: 'Betaling forud', pomesyachno: 'Månedlig betaling', mes: ['1 måned', '2 måneder', '3 måneder', '4 måneder', '5 måneder', '6 måneder'],
        klassy: { small: 'Lille bil', medium: 'Mellem bil', family: 'Familiebil eller automatgear' },
        prim: ['Alle priser er i euro og inkl. moms.', 'Fri kilometer.', 'Forsikring med selvrisiko er inkluderet.', 'Depositum: {d} €.', 'Aftalen kan altid opsiges til udgangen af en måned uden gebyr.'],
        knopka: 'Spørg om langtidsleje', zapros: 'Hej! Jeg vil gerne høre om langtids billeje.'
      },
      znat: { h: 'Godt at vide' },
      razdely: [
        { h: 'Udlevering og aflevering', p: [
          'Du kan hente bilen i Alicante lufthavn eller i Punta Prima / Playa Flamenca.',
          'Vores biler står ved et parkeringsfirma i lufthavnen. De henter jer i lufthavnen ved ankomst, og der er døgnåbent 365 dage om året uden merpris.',
          'Aflevering et andet sted end udleveringsstedet koster 50 €.'
        ] },
        { h: 'Barnestole', p: [
          'Barnestol 76–105 cm eller 100–150 cm: 5 € pr. dag, maks. 50 € pr. leje.',
          'Børnepude: gratis. Skriv det i din booking.'
        ] },
        { h: 'Lejebetingelser', p: [
          'Bilen leveres med brændstof og skal leveres tilbage med ca. samme mængde brændstof.',
          'Bilen må ikke føres af personer under 25 år.',
          'Føreren skal altid have gyldigt kørekort og være ædru. Promillegrænsen i Spanien er 0,2 ‰.',
          'Rygning og bortkørsel af byggematerialer og haveaffald er ikke tilladt i bilen. Ekstra rengøring pga. ovenstående samt groft svineri, spildte drikkevarer m.m. faktureres med 100 €.',
          'Det er ikke tilladt at køre ud af Spanien uden ekstra forsikring på 150 €.',
          'Bortkomst af nøgle faktureres med 300 €.',
          'Lejer betaler selv for brændstof, parkering, vejafgift, lufthavnsafgift samt fart- og parkeringsbøder. Bøder eftersendes på mail til lejer.',
          'Skader på bilen betales af lejer, hvis skaden sker ved ulovlig parkering.',
          'Hvis bilen parkeres ulovligt og fjernes eller beslaglægges af myndighederne, betaler lejer 1000 € for afhentning, og der refunderes ingen leje eller erstatningsbil i perioden.',
          'Lejeprisen er inkl. forsikring af bilen og uden selvrisiko.',
          'Ved punktering betaler lejer selv for lapning, evt. nyt dæk hvis værkstedet vurderer, at dækket ikke kan lappes.',
          'Ved indbetaling af leje accepteres vores lejebetingelser. Den fulde leje tilbagebetales ved afbestilling senest 8 dage før lejen starter. Ved senere afbestilling tilbageholdes 50 €; ved afbestilling senere end 24 timer før tilbageholdes 100 €. Ved alle bankoverførsler tilbageholdes 25 € i transfergebyr.'
        ], tabl: [['Beslaglagt bil', '1000 €'], ['Kørsel uden for Spanien', '150 €'], ['Bortkomst af nøgle', '300 €'], ['Ekstra rengøring', '100 €']] },
        { h: 'Uheld og vejhjælp', p: [
          'Færdselsuheld, sammenstød og akut hjælp: ring altid 112. Politiet afgør sagen på stedet og udfylder skadesrapporten fra handskerummet; du får en kopi.',
          'Får bilen en mekanisk defekt, så ring til vejhjælp: +34 914 522 912. Du hører en lang automatisk besked på spansk; taler du ikke spansk, så vent 2–3 minutter på en engelsktalende medarbejder.',
          'Oricosta kan desværre ikke hjælpe direkte i denne situation: vejhjælpen skal have DIT telefonnummer for at finde jer. De sender en SMS eller WhatsApp, når hjælpen er på vej, og I kan følge redningskøretøjet live på telefonen.',
          'Fortæl vejhjælpen, hvor mange personer der er i bilen. Tag de 2 gule veste fra bilen på, før I stiger ud, og afmærk bilen med de 2 advarselstrekanter.',
          'Kan bilen ikke laves på stedet, skal den bringes til Autofix, C. Antonio Ruiz Coves 8, 03183 Torrevieja, Alicante.',
          'Informer os venligst om hændelsen, og om I har brug for en anden bil: +34 602 223 981 eller billeje@oricosta.com.'
        ] },
        { h: 'Om Oricosta', p: [
          'Oricosta.com blev etableret i 2022 og er et danskejet biludlejningsfirma med biler i Alicante og Punta Prima.',
          'Vi vil ikke være som de andre, derfor kalder vi vores kunder for gæster. Vi vil være mere fleksible og gøre det nemmere og hurtigere at leje bil.',
          'Firmaet er internetbaseret og uden fysisk kontor, så vi i fred og ro laver alt papirarbejdet på email inden ankomst til Alicante. Ved ankomst slipper I for ventetid og spørgsmål om forsikring, depositum, selvrisiko og spærring på kreditkort. I skal kun have nøglen udleveret.',
          'Vi vil bare gerne have, at du kommer på ferie hurtigst muligt. Venlig hilsen, team oricosta.com'
        ] }
      ],
      podval: { kontakt: 'Kontakt', adres: 'Adresse', telefon: 'Telefon', pochta: 'Email', pomosh: 'Vejhjælp', avariya: 'Uheld og akut hjælp' },
      usl: { nav: 'Lejebetingelser', h: 'Vilkår og betingelser', lead: 'Betingelserne gælder for al leje hos Oricosta.com. Ved indbetaling af leje accepteres vores lejebetingelser.', ceny: 'Gebyrer', fb: 'Facebook' },
      foto: { nav: 'Fotokreditering', h: 'Fotokreditering', lead: 'Bilerne på billederne er samme mærker og modeller som i vores bilpark, men ikke vores egne biler: billederne er til illustration. Din bil kan have en anden farve eller version. Alle fotos stammer fra Wikimedia Commons under frie licenser.', izm: 'Ændringer: baggrunden er erstattet med en studiebaggrund, nummerpladen er dækket. De redigerede billeder deles under samme licens som originalen.', avtor: 'Foto', lic: 'Licens', ist: 'Kilde' },
      yazyk: 'Sprog'
    }
  },

  es: {
    chto: 'alquiler de coches en Orihuela Costa y el aeropuerto de Alicante',
    pochta: 'carrental@oricosta.com',
    chasy: 'Entrega y devolución 24/7, los 365 días del año',
    klassy: { small: 'Coche pequeño', medium: 'Coche mediano', family: 'Coche familiar', automatic: 'Coche automático' },
    opis: {
      small: 'Citroën C3, Fiat Panda o Fiat Punto.',
      medium: 'Citroën Xsara, Peugeot 307, Ford Focus o Citroën C4.',
      family: 'Seat Ibiza, Ford C-Max o Ford Focus.',
      automatic: 'Ford Focus o Peugeot con cambio automático.'
    },
    gear: 'Automático',
    specs: [['Seguro', 'Todo incluido, sin franquicia'], ['Fianza', 'Sin fianza'], ['Tarjeta de crédito', 'Sin bloqueo en la tarjeta'], ['Conductor adicional', 'Gratis'], ['Alquiler mínimo', '4 días']],
    mesta: ['Aeropuerto de Alicante', 'Punta Prima / Playa Flamenca'],
    opcii: [['seat-small', 'Silla infantil 76–105 cm (máx. 50 € por alquiler)'], ['seat-big', 'Silla infantil 100–150 cm (máx. 50 € por alquiler)']],
    teksty: {
      nav: { ghost: 'Inicio', fleet: 'Nuestros coches', service: 'Sobre nosotros' },
      reserve: 'Reservar',
      heroPill: 'Orihuela Costa y aeropuerto de Alicante',
      heroDesc: 'Tu coche te espera en el aeropuerto de Alicante o en Punta Prima. Todo incluido: sin fianza y sin bloqueo en tu tarjeta de crédito.',
      heroGhost: 'Sin fianza',
      heroMain: ['Alquila un coche', 'sin complicaciones'],
      about: 'Hacemos todo el papeleo por email antes de que llegues a Alicante. Sin esperas ni preguntas sobre seguro, fianza o franquicia. Solo recoges la llave.',
      words: 'Todo incluido: sin franquicia, sin fianza, sin bloqueo en la tarjeta. Elige tu coche.',
      specs: 'Detalles',
      perDay: 'Por día desde',
      order: 'Reservar',
      call: 'Llamar',
      park: 'Elige el tipo de coche. El precio depende de la temporada y el alquiler mínimo es de 4 días.',
      usloviya: 'Todo incluido: sin franquicia, sin fianza, sin bloqueo en la tarjeta. Conductor adicional, limpieza, traslado, asistencia en carretera y coche de sustitución gratis. Cancelación gratuita hasta 8 días antes del inicio del alquiler. Devolver el coche en un lugar distinto al de recogida cuesta 50 €.',
      sutki: 'La calculadora muestra el precio del periodo rojo. Los periodos verde y azul cuestan más y se aplica un precio mínimo de alquiler: consulta los precios por temporada más abajo. El alquiler mínimo es de 4 días; para alquileres más cortos, contáctanos.'
    },
    info: {
      menu: 'Precios',
      vkl: { h: 'Todo está incluido', lead: 'Todos nuestros coches son todo incluido, así que no hay costes extra a la llegada. No son coches nuevos, pero están muy bien mantenidos y la seguridad es nuestra prioridad.' },
      vklSpisok: [
        'Matriculados y asegurados para alquiler', 'Traslado gratis', 'Limpieza gratis', 'Conductor adicional gratis',
        'Entrega rápida y gratuita 24/7', 'Asistencia en carretera gratis', 'Coche de sustitución gratis',
        'Cancelación gratuita hasta 8 días antes', 'Sin franquicia', 'Pago seguro por enlace o tarjeta',
        'Sin fianza', 'Sin bloqueo en la tarjeta', 'IVA incluido', 'Soporte por email gratis', 'Soporte telefónico gratis'
      ],
      ceny: { h: 'Precios por temporada', lead: 'El precio depende del periodo de tu alquiler. El alquiler mínimo es de 4 días; para alquileres más cortos, pídenos precio.', den: 'día', nedelya: 'semana', min: 'Precio mínimo de alquiler', klass: 'Tipo de coche' },
      sezony: { red: 'Periodo rojo', green: 'Periodo verde', blue: 'Periodo azul' },
      kalendar: { h: 'Calendario de temporadas', seychas: 'Ahora' },
      dolgo: {
        h: 'Alquiler de larga duración', period: 'Válido del {s} al {po}.',
        srazu: 'Pago por adelantado', pomesyachno: 'Pago mensual', mes: ['1 mes', '2 meses', '3 meses', '4 meses', '5 meses', '6 meses'],
        klassy: { small: 'Coche pequeño', medium: 'Coche mediano', family: 'Coche familiar o automático' },
        prim: ['Todos los precios son en euros e incluyen IVA.', 'Kilometraje ilimitado incluido.', 'Seguro con franquicia incluido.', 'Fianza: {d} €.', 'El contrato se puede cancelar siempre al final de cada mes, sin coste.'],
        knopka: 'Consultar larga duración', zapros: '¡Hola! Quiero información sobre el alquiler de coche de larga duración.'
      },
      znat: { h: 'Información útil' },
      razdely: [
        { h: 'Recogida y devolución', p: [
          'Puedes recoger el coche en el aeropuerto de Alicante o en Punta Prima / Playa Flamenca.',
          'Nuestros coches están en un parking del aeropuerto. Te recogen en el aeropuerto a tu llegada y abren 24/7, los 365 días del año, sin coste adicional.',
          'Devolver el coche en un lugar distinto al de recogida cuesta 50 €.'
        ] },
        { h: 'Sillas infantiles', p: [
          'Silla infantil de 76–105 cm o de 100–150 cm: 5 € por día, máximo 50 € por alquiler.',
          'Cojín elevador infantil: gratis. Pídelo en tu reserva.'
        ] },
        { h: 'Condiciones de alquiler', p: [
          'El coche se entrega con combustible y debe devolverse con aproximadamente la misma cantidad.',
          'El coche no puede ser conducido por menores de 25 años.',
          'El conductor debe tener siempre un permiso de conducir válido y estar sobrio. El límite de alcohol en España es de 0,2 ‰.',
          'No está permitido fumar ni transportar materiales de construcción o restos de jardín en el coche. La limpieza extra por ello, por suciedad grave, bebidas derramadas y similares se factura con 100 €.',
          'No está permitido salir de España sin un seguro adicional de 150 €.',
          'La pérdida de la llave se factura con 300 €.',
          'El arrendatario paga el combustible, aparcamiento, peajes, tasas de aeropuerto y las multas de velocidad y aparcamiento. Las multas se reenvían al arrendatario por email.',
          'Los daños al coche los paga el arrendatario si se deben a un aparcamiento ilegal.',
          'Si el coche se aparca ilegalmente y las autoridades lo retiran o lo inmovilizan, el arrendatario paga 1000 € por la recogida, y no se reembolsa el alquiler ni se da coche de sustitución durante ese periodo.',
          'El precio del alquiler incluye el seguro del coche sin franquicia.',
          'En caso de pinchazo, el arrendatario paga la reparación o un neumático nuevo si el taller considera que no se puede reparar.',
          'Al pagar el alquiler aceptas nuestras condiciones. Se reembolsa el importe completo si cancelas como mínimo 8 días antes del inicio del alquiler. Si cancelas más tarde, se retienen 50 €; si cancelas con menos de 24 horas, se retienen 100 €. En todas las transferencias bancarias se retienen 25 € de comisión bancaria.'
        ], tabl: [['Coche retirado por la grúa', '1000 €'], ['Conducir fuera de España', '150 €'], ['Pérdida de la llave', '300 €'], ['Limpieza extra', '100 €']] },
        { h: 'Accidentes y asistencia en carretera', p: [
          'Accidentes de tráfico, colisiones y emergencias: llama siempre al 112. La policía resuelve el caso en el lugar y rellena el parte de daños de la guantera; recibirás una copia.',
          'Si el coche tiene una avería mecánica, llama a la asistencia en carretera: +34 914 522 912.',
          'Oricosta no puede ayudarte directamente en esta situación: la asistencia necesita TU número de teléfono para localizarte. Te envían un SMS o WhatsApp cuando la ayuda está en camino y puedes seguir la grúa en directo en tu móvil.',
          'Indica a la asistencia cuántas personas hay en el coche. Ponte uno de los 2 chalecos amarillos del coche antes de salir y señaliza el coche con los 2 triángulos de emergencia.',
          'Si el coche no se puede reparar en el lugar, debe llevarse a Autofix, C. Antonio Ruiz Coves 8, 03183 Torrevieja, Alicante.',
          'Avísanos del incidente y de si necesitas otro coche: +34 602 223 981 o carrental@oricosta.com.'
        ] },
        { h: 'Sobre Oricosta', p: [
          'Oricosta.com se fundó en 2022. Es una empresa danesa de alquiler de coches con vehículos en Alicante y Punta Prima.',
          'No queremos ser como los demás, por eso llamamos a nuestros clientes huéspedes. Queremos ser más flexibles y hacer que alquilar un coche sea más fácil y rápido.',
          'La empresa funciona por internet y no tiene oficina física, así que hacemos todo el papeleo juntos por email antes de que llegues a Alicante. A tu llegada te ahorras esperas y preguntas sobre seguro, fianza, franquicia y bloqueos en la tarjeta. Solo recoges la llave.',
          'Solo queremos que empieces tus vacaciones cuanto antes. Un saludo, el equipo de oricosta.com'
        ] }
      ],
      podval: { kontakt: 'Contacto', adres: 'Dirección', telefon: 'Teléfono', pochta: 'Email', pomosh: 'Asistencia en carretera', avariya: 'Accidentes y emergencias' },
      usl: { nav: 'Términos y condiciones', h: 'Términos y condiciones', lead: 'Estas condiciones se aplican a todos los alquileres con Oricosta.com. Al pagar el alquiler, las aceptas.', ceny: 'Tarifas', fb: 'Facebook' },
      foto: { nav: 'Créditos de las fotos', h: 'Créditos de las fotos', lead: 'Los coches de las fotos son de las mismas marcas y modelos que nuestra flota, pero no son nuestros coches: las imágenes son ilustrativas. Tu coche puede tener otro color o versión. Todas las fotos proceden de Wikimedia Commons con licencias libres.', izm: 'Cambios: fondo sustituido por un fondo de estudio y matrícula cubierta. Las imágenes editadas se comparten con la misma licencia que el original.', avtor: 'Foto', lic: 'Licencia', ist: 'Fuente' },
      yazyk: 'Idioma'
    }
  }
};

/* ---------- Сборка данных для шаблона ---------- */

(function () {
  var T = TEKST[LANG];
  var spec = function () { return T.specs.map(function (s) { return s.slice(); }); };
  var klass = function (id) {
    var c = CENY[id];
    return {
      id: id, name: T.klassy[id], brand: '', year: '', classes: [T.klassy[id]], types: [MODELI[id]],
      gear: id === 'automatic' ? T.gear : '', fuel: '', doors: '', bags: '',
      price: [c.red[0], c.red[0], c.red[0], c.red[0]], deposit: 0, specs: spec(), features: [],
      photos: FOTO[id].map(function (f) { return M + 'park/' + f + '.webp' + MV; })
    };
  };

  window.SAJT = {
    primer: false,
    lang: LANG,
    nazvanie: 'Oricosta',
    chto: T.chto,
    logo: '',
    valyuta: '€',
    kontakty: {
      telegram: '', whatsapp: '34602223981', viber: '',
      telefon: '+34 602 223 981',
      pochta: T.pochta,
      adres: 'Punta Prima, Orihuela Costa',
      chasy: T.chasy
    },
    pomosh: '+34 914 522 912',
    facebook: 'https://www.facebook.com/profile.php?id=100088229002270',
    glavnoeVideo: M + 'hero.mp4' + MV,
    glavnoeVideoKadr: M + 'hero-poster.webp' + MV,
    teksty: Object.assign({ brand: '', heroHint: '', podacha: '', kodTelefona: '+34' }, T.teksty),
    marki: ['Citroën', 'Fiat', 'Ford', 'Peugeot', 'Seat'],
    ryad: RYAD.map(function (r) {
      return { name: T.klassy[r[0]], desc: T.opis[r[0]], price: CENY[r[0]].red[0], location: T.mesta[0], extra: 1, img: M + 'row/' + r[1] + '.webp' + MV, id: r[0] };
    }),
    park: ['small', 'medium', 'family', 'automatic'].map(klass),
    mesta: [
      { id: 'office', label: T.mesta[0], price: 0, address: false },
      { id: 'city', label: T.mesta[1], price: 0, address: false }
    ],
    opcii: T.opcii.map(function (o) { return { id: o[0], icon: 'person-arms-up', label: o[1], price: 5 }; }),

    /* для dop.js: блоки с сезонными ценами, условиями и подвалом */
    ceny: CENY,
    periody: PERIODY,
    dolgo: DOLGO,
    info: T.info,
    avtory: AVTORY
  };
})();
