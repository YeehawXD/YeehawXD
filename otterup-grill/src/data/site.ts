// ALT INDHOLD BOR HER. Ret tekst, priser og åbningstider i denne fil, så følger hele siden med.
//
// Kilde: den gamle hjemmeside (grilleniotterup.dk/menu-1 og /kontakt), hentet december 2026.
// Skal bekræftes af ejeren: alle priser, åbningstider, telefonnummer, domæne og navnet "Otterup Grill".
// Stavning er rettet enkelte steder (fx "Cheese burger" → "Cheeseburger", "Mozarella" → "Mozzarella").

export const site = {
  name: 'Otterup Grill',
  url: 'https://grilleniotterup.dk',
  title: 'Grillbar i Otterup med spydstegt kylling',
  description:
    'Grillbar på Plantagevej 6 i Otterup. Spydstegt kylling, burgere, bøfsandwich og hotdogs alle dage kl. 12 til 20. Ring og bestil på 30 40 20 20.',
  phone: '30 40 20 20',
  phoneHref: 'tel:+4530402020',
  street: 'Plantagevej 6',
  zip: '5450',
  city: 'Otterup',
  route: 'https://www.google.com/maps/dir/?api=1&destination=Plantagevej%206%2C%205450%20Otterup',
  facebook: 'https://facebook.com/grilleniotterup',
  // Timer som decimaltal: 17.5 = kl. 17.30. Samme tid alle ugens dage.
  opens: 12,
  closes: 20,
  // Dage med lukket, fx ['2026-12-24', '2026-12-25', '2026-12-31']. Så skriver siden selv "Lukket i dag".
  closedDates: [] as string[],
  chicken: { orderBy: 15, ready: 17.5 },
};

/** 17.5 → "17.30", 12 → "12" */
export const clock = (h: number) => (h % 1 ? `${Math.floor(h)}.${String(Math.round((h % 1) * 60)).padStart(2, '0')}` : String(h));

export type Item = { name: string; note?: string; price: number | [number, number]; plus?: boolean };
export type Group = { title?: string; cols?: [string, string]; items: Item[]; side?: boolean };
export type Category = { id: string; name: string; intro?: string; teaser: string; groups: Group[] };

const beef: [string, string] = ['150 g', '250 g'];
const size: [string, string] = ['Lille', 'Stor'];

export const menu: Category[] = [
  {
    id: 'burgere',
    name: 'Burgere',
    intro: 'Gør den til en menu med pommes frites og en halv liter sodavand for 49 kr. oveni.',
    teaser: 'Big, bacon, salsa, nacho, jumbo',
    groups: [
      {
        cols: beef,
        items: [
          { name: 'Big burger', note: 'Iceberg, tomat, agurk, rå løg, burgerdressing, mayo', price: [65, 85] },
          { name: 'Cheeseburger', note: 'Ost, iceberg, tomat, agurk, rå løg, burgerdressing, mayo', price: [70, 90] },
          { name: 'Baconburger', note: 'Bacon, iceberg, tomat, agurk, rå løg, burgerdressing, mayo', price: [70, 90] },
          { name: 'Bacon cheeseburger', note: 'Bacon, ost, iceberg, tomat, agurk, rå løg, burgerdressing, mayo', price: [75, 95] },
          { name: 'Salsaburger', note: 'Mixed salat, soltørrede tomater, jalapeños, guacamole, aioli, ost, chili cheese', price: [80, 100] },
          { name: 'Jumboburger', note: 'Som Big burger, men med to bøffer', price: [90, 130] },
          { name: 'Dobbelt bacon cheeseburger', note: 'To bøffer, to gange ost og to gange bacon', price: [110, 150] },
        ],
      },
      {
        title: 'Uden oksebøf',
        items: [
          { name: 'Kyllingburger', note: 'Paneret inderfilet, bacon, mixed salat, tomat, agurk, karrydressing, løg', price: 80 },
          { name: 'Kylling nachoburger', note: 'Kylling nachobøf, bacon, mixed salat, tomat, agurk, karrydressing, løg', price: 90 },
          { name: 'Ribbensburger', note: 'Mixed salat, rødkål, syltet agurk, mayo', price: 70 },
          { name: 'Børneburger', note: 'Salat, tomat, agurk, burgerdressing, mayo', price: 40 },
          { name: 'Ekstra ost eller bacon', price: 10, plus: true },
        ],
      },
    ],
  },
  {
    id: 'kylling',
    name: 'Kylling',
    intro: 'De spydstegte er klar ca. kl. 17.30 og bør bestilles inden kl. 15.',
    teaser: 'Halve fra spyddet eller frituren',
    groups: [
      {
        cols: ['Kylling', 'Med fritter'],
        items: [
          { name: 'Halv spydstegt kylling', note: 'Frisk, stegt på spyd', price: [90, 105] },
          { name: 'Halv grillkylling', note: 'Fra frituren', price: [85, 100] },
        ],
      },
    ],
  },
  {
    id: 'sandwich',
    name: 'Bøfsandwich og pita',
    intro: 'Kan også blive til en menu for 49 kr. oveni.',
    teaser: 'Med eller uden brun sovs',
    groups: [
      {
        cols: beef,
        items: [
          { name: 'Bøfsandwich', price: [65, 85] },
          { name: 'Bøfsandwich med sovs', price: [70, 90] },
        ],
      },
      {
        title: 'Pita og de små',
        items: [
          { name: 'Pita', note: 'Salat, tomat, agurk, rå løg, crème fraîche', price: 65 },
          { name: 'Pita mega med kebab eller kylling', note: 'Salat, tomat, agurk, rå løg, crème fraîche', price: 85 },
          { name: 'Børnesandwich', note: 'Ketchup, remoulade, syltet agurk, ristede løg', price: 50 },
          { name: 'Ærter, majs eller jalapeños', price: 7, plus: true },
        ],
      },
    ],
  },
  {
    id: 'poelser',
    name: 'Pølser og hotdogs',
    teaser: 'Rød, ristet, fransk, Big & Spicy',
    groups: [
      {
        items: [
          { name: 'Rød pølse', price: 23 },
          { name: 'Ristet pølse', price: 23 },
          { name: 'Fransk hotdog', price: 25 },
          { name: 'Hotdog, rød eller ristet', price: 30 },
          { name: 'Hotdog eller fransk med Big & Spicy', price: 45 },
        ],
      },
      {
        title: 'Brød til',
        side: true,
        items: [
          { name: 'Pølsebrød', price: 7 },
          { name: 'Løgbrød', price: 10 },
          { name: 'Agurkebrød', price: 10 },
          { name: 'Kradser', price: 14 },
        ],
      },
    ],
  },
  {
    id: 'mix',
    name: 'Mix og tallerkener',
    teaser: 'Pølsemix, kebabmix, herregårdsbøf',
    groups: [
      {
        title: 'Mix, dressing ved siden af',
        cols: size,
        items: [
          { name: 'Pølsemix', note: 'Karryketchup, rå løg', price: [65, 95] },
          { name: 'Kebabmix', note: 'Salat, crème fraîche, rå løg', price: [65, 95] },
          { name: 'Nuggetmix', note: '6 eller 12 nuggets', price: [65, 95] },
          { name: 'Frikadellemix', note: 'Remoulade, rå løg', price: [65, 95] },
        ],
      },
      {
        title: 'På tallerken',
        items: [
          { name: 'Herregårdsbøf', note: 'Pommes frites, ærter, bearnaise', price: 100 },
          { name: 'Skinkeschnitzel', note: 'Pommes frites, ærter, bearnaise', price: 107 },
          { name: 'Fiskefilet', note: 'Pommes frites', price: 85 },
        ],
      },
      {
        title: 'Ved siden af',
        side: true,
        cols: size,
        items: [
          { name: 'Pommes frites', price: [35, 46] },
          { name: 'Salat', price: [35, 50] },
        ],
      },
      {
        side: true,
        items: [
          { name: 'Husets skinketoast', price: 30 },
          { name: 'Kæmpe forårsrulle', price: 30 },
          { name: 'Dyppelse', note: 'Agurkesalat, remoulade, ketchup, pom-sauce, mayo, karryketchup, sennep, aioli, smoked BBQ, chili mayo med flere', price: 7 },
        ],
      },
    ],
  },
  {
    id: 'snacks',
    name: 'Snacks og kurve',
    intro: 'Vælg mellem mayo, barbecue og hvidløg til kurvene.',
    teaser: 'Løgringe, chili cheese, tre kurve',
    groups: [
      {
        title: 'Kurve til deling',
        items: [
          { name: 'Kurv 1', note: '2 mozzarella sticks, 1 southern fried chicken, 2 løgringe, 1 kyllingnugget, 4 crisscuts, 1 dyppelse', price: 55 },
          { name: 'Kurv 2', note: '2 mozzarella sticks, 1 southern fried chicken, 4 løgringe, 2 kyllingnuggets, 4 crisscuts, 2 chili cheese, 2 dyppelser', price: 85 },
          { name: 'Kurv 3', note: '4 mozzarella sticks, 2 southern fried chicken, 4 løgringe, 4 kyllingnuggets, 6 crisscuts, 4 chili cheese, 1 jalapeño med cheddar, 2 BBQ wings, 2 dyppelser', price: 135 },
        ],
      },
      {
        title: 'Én slags',
        items: [
          { name: '10 løgringe', price: 55 },
          { name: '8 chili cheese', price: 55 },
          { name: '8 mozzarella sticks', price: 55 },
          { name: '8 kyllingnuggets', price: 55 },
          { name: '5 BBQ wings', price: 55 },
          { name: '3 southern fried chicken', price: 55 },
          { name: '3 jalapeños med cheddar', price: 55 },
        ],
      },
    ],
  },
  {
    id: 'boern',
    name: 'Børnemenuer',
    intro: 'Til børn under 6 år. Der er altid juice og en dyppelse med.',
    teaser: 'Med juice og dyppelse',
    groups: [
      {
        items: [
          { name: 'Pølsemix', note: 'Pølsestykker og pommes frites', price: 50 },
          { name: 'Nuggetmix', note: '4 kyllingnuggets og pommes frites', price: 50 },
          { name: 'Frikadellemix', note: '5 minifrikadeller og pommes frites', price: 50 },
          { name: 'Fiskefilet', note: '1 fiskefilet og pommes frites', price: 60 },
          { name: 'Børneburger', note: 'Salat, tomat, agurk, mayo, burgerdressing', price: 60 },
          { name: 'Børnesandwich', note: 'Ketchup, remoulade, syltet agurk, ristede løg', price: 60 },
        ],
      },
    ],
  },
  {
    id: 'drikke',
    name: 'Drikkelse',
    teaser: 'Sodavand, øl og fire størrelser Cocio',
    groups: [
      {
        items: [
          { name: 'Sodavand, 0,5 l', price: 25 },
          { name: 'Kildevand, 0,5 l', price: 20 },
          { name: 'Øl, 0,33 l', price: 20 },
          { name: 'Cocio, 0,24 l', price: 18 },
          { name: 'Cocio, 0,4 l', price: 28 },
          { name: 'Cocio, 0,6 l', price: 35 },
          { name: 'Cocio, 0,9 l', price: 45 },
        ],
      },
    ],
  },
];

// "fra"-prisen regnes uden tilkøb og tilbehør, så den ikke lover for meget.
const prices = (c: Category) => c.groups.filter((g) => !g.side).flatMap((g) => g.items.filter((i) => !i.plus).flatMap((i) => i.price));
export const fromPrice = (c: Category) => Math.min(...prices(c));
