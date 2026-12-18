/* ВСЁ СОДЕРЖАНИЕ САЙТА ЗДЕСЬ. Остальные файлы не менять. */
window.SAJT = {
  primer: false,
  nazvanie: 'Oricosta',
  chto: 'car rental in Orihuela Costa and Alicante airport',
  logo: '',
  valyuta: '€',

  kontakty: {
    telegram: '',
    whatsapp: '34602223981',
    viber: '',
    telefon: '+34 602 223 981',
    pochta: 'carrental@oricosta.com',
    adres: 'Punta Prima, Orihuela Costa',
    chasy: 'Pick-up and delivery 24/7'
  },

  glavnoeVideo: './media/hero.mp4',
  glavnoeVideoKadr: './media/hero-poster.webp',

  teksty: {
    brand: '',
    nav: { ghost: 'Overview', fleet: 'Our cars', service: 'About' },
    reserve: 'Book now',
    heroPill: 'Orihuela Costa and Alicante airport',
    heroDesc: 'Your car is waiting at Alicante airport or in Punta Prima. All inclusive: no deposit and no hold on your credit card.',
    heroHint: '',
    heroGhost: 'No deposit',
    heroMain: ['Rent a car', 'the easy way'],
    about: 'We do the paperwork by email before you arrive. No waiting, no questions about insurance or deposit. You only collect the key.',
    words: 'All inclusive: no deductible, no deposit, no hold on your credit card. Choose your car.',
    specs: 'Details',
    perDay: 'Per day from',
    order: 'Book',
    call: 'Call',
    park: 'Pick a car type and the calculator shows the cost for your dates.',
    usloviya: 'All inclusive: no deductible, no deposit, no hold on your credit card, free extra driver, free cleaning and free roadside assistance. Free cancellation up to 8 days before booking.',
    podacha: '',
    sutki: 'The calculator uses the lowest price (red period). Green and blue periods cost more and a minimum rental price applies.',
    kodTelefona: '+34'
  },
  marki: ['Citroën', 'Fiat', 'Ford', 'Peugeot', 'Seat'],

  ryad: [
    { name: 'Small car', desc: 'Citroën C3, Fiat Panda or Fiat Punto.', price: 22, location: 'Alicante airport', extra: 1, img: 'https://oricosta.com/wp-content/uploads/2024/05/Citroen-C3.jpg', id: 'small' },
    { name: 'Medium car', desc: 'Citroën Xsara, Peugeot 307, Ford Focus or Citroën C4.', price: 24, location: 'Alicante airport', extra: 1, img: 'https://oricosta.com/wp-content/uploads/2024/08/Ford-Focus.jpg', id: 'medium' },
    { name: 'Family car', desc: 'Seat Ibiza, Ford C-Max or Ford Focus.', price: 28, location: 'Alicante airport', extra: 1, img: 'https://oricosta.com/wp-content/uploads/2024/03/Seat-Ibiza-1.jpg', id: 'family' },
    { name: 'Automatic car', desc: 'Ford Focus or Peugeot with automatic gearbox.', price: 28, location: 'Alicante airport', extra: 1, img: 'https://oricosta.com/wp-content/uploads/2025/07/Ford-Focus-4701.jpg', id: 'automatic' },
    { name: 'Small car', desc: 'Citroën C3, Fiat Panda or Fiat Punto.', price: 22, location: 'Alicante airport', extra: 1, img: 'https://oricosta.com/wp-content/uploads/2024/03/Fiat.jpg', id: 'small' }
  ],

  park: [
    { id: 'small', name: 'Small car', brand: '', year: '', classes: ['Small car'], types: ['Citroën C3, Fiat Panda, Fiat Punto'], gear: '', fuel: '', doors: '', bags: '', price: [22, 22, 22, 22], deposit: 0, specs: [['Insurance', 'All inclusive, no deductible'], ['Deposit', 'No deposit'], ['Credit card', 'No hold on your card'], ['Extra driver', 'Free']], features: [], photos: ['https://oricosta.com/wp-content/uploads/2024/05/Citroen-C3.jpg', 'https://oricosta.com/wp-content/uploads/2024/03/Fiat.jpg', 'https://oricosta.com/wp-content/uploads/2025/12/Fiat-Punto.jpg'] },
    { id: 'medium', name: 'Medium car', brand: '', year: '', classes: ['Medium car'], types: ['Citroën Xsara, Peugeot 307, Ford Focus, Citroën C4'], gear: '', fuel: '', doors: '', bags: '', price: [24, 24, 24, 24], deposit: 0, specs: [['Insurance', 'All inclusive, no deductible'], ['Deposit', 'No deposit'], ['Credit card', 'No hold on your card'], ['Extra driver', 'Free']], features: [], photos: ['https://oricosta.com/wp-content/uploads/2024/08/Ford-Focus.jpg', 'https://oricosta.com/wp-content/uploads/2024/08/Citroen-Xsara-1.jpg', 'https://oricosta.com/wp-content/uploads/2023/05/Peugeot-307.jpg', 'https://oricosta.com/wp-content/uploads/2026/04/Ford-Focus-blue.jpg', 'https://oricosta.com/wp-content/uploads/2025/07/Ford-Focus-Sedan-5201.jpg', 'https://oricosta.com/wp-content/uploads/2025/08/Red-Ford-Focus.jpg', 'https://oricosta.com/wp-content/uploads/2025/12/Citroen-C4.jpg', 'https://oricosta.com/wp-content/uploads/2025/07/Ford-Focus-4377.jpg'] },
    { id: 'family', name: 'Family car', brand: '', year: '', classes: ['Family car'], types: ['Seat Ibiza, Ford C-Max, Ford Focus'], gear: '', fuel: '', doors: '', bags: '', price: [28, 28, 28, 28], deposit: 0, specs: [['Insurance', 'All inclusive, no deductible'], ['Deposit', 'No deposit'], ['Credit card', 'No hold on your card'], ['Extra driver', 'Free']], features: [], photos: ['https://oricosta.com/wp-content/uploads/2024/03/Seat-Ibiza-1.jpg', 'https://oricosta.com/wp-content/uploads/2024/03/Ford-C-Max.jpg', 'https://oricosta.com/wp-content/uploads/2024/08/Ford-focus-1-1.jpg'] },
    { id: 'automatic', name: 'Automatic car', brand: '', year: '', classes: ['Automatic car'], types: ['Ford Focus, Peugeot'], gear: 'Automatic', fuel: '', doors: '', bags: '', price: [28, 28, 28, 28], deposit: 0, specs: [['Insurance', 'All inclusive, no deductible'], ['Deposit', 'No deposit'], ['Credit card', 'No hold on your card'], ['Extra driver', 'Free']], features: [], photos: ['https://oricosta.com/wp-content/uploads/2025/07/Ford-Focus-4701.jpg', 'https://oricosta.com/wp-content/uploads/2026/09/Ford-Focus-blaa-1.jpg', 'https://oricosta.com/wp-content/uploads/2024/05/Peugeot-7-personer.jpg', 'https://oricosta.com/wp-content/uploads/2024/08/Ford-focus-1-1.jpg'] }
  ],

  mesta: [
    { id: 'office', label: 'Alicante airport', price: 0, address: false },
    { id: 'city', label: 'Punta Prima / Playa Flamenca', price: 0, address: false }
  ],
  opcii: []
};
