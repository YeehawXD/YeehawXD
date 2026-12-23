// ALT INDHOLD BOR HER. Ret tekst, priser og åbningstider i denne fil, så følger hele siden med.
//
// Menu og priser: ejerens menukort af 10. december 2026.
// Åbningstider, telefon og Facebook: den gamle hjemmeside. Skal bekræftes af ejeren.

export const site = {
  name: 'Grillen i Otterup',
  url: 'https://grilleniotterup.dk',
  title: 'Burgere, pølser og spydstegt kylling',
  description:
    'Grillbar på Plantagevej 6 i Otterup. Spydstegt kylling, burgere, bøfsandwich og hotdogs alle dage kl. 12 til 20. Ring og bestil på 30 40 20 20.',
  phone: '30 40 20 20',
  phoneHref: 'tel:+4530402020',
  // Link til online bestilling (fx fra Flatpay). Tomt = ingen knap. Udfyldt = "Bestil online" vises øverst, på forsiden og under Find os.
  orderUrl: '',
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

/** Tillægget, når en ret laves som menu. */
export const menuTilbud = { pris: 49, tekst: 'Med pommes frites og en halv liter sodavand' };

/** 17.5 → "17.30", 12 → "12" */
export const clock = (h: number) => (h % 1 ? `${Math.floor(h)}.${String(Math.round((h % 1) * 60)).padStart(2, '0')}` : String(h));

export type Item = { name: string; note?: string; price: number | [number, number]; plus?: boolean };
export type Group = { title?: string; cols?: [string, string]; items: Item[] };
/** `tilbud` viser det mørke felt "Gør den til en menu" under kategorien. */
export type Category = { id: string; name: string; intro?: string; tilbud?: string; groups: Group[] };

const beef: [string, string] = ['150 g', '250 g'];
const size: [string, string] = ['Lille', 'Stor'];

export const menu: Category[] = [
  {
    id: 'burgere',
    name: 'Burgere',
    tilbud: 'Gør den til en menu',
    groups: [
      {
        cols: beef,
        items: [
          { name: 'Big burger', note: 'Iceberg, tomat, agurk, rå løg, burgerdressing, mayo', price: [69, 89] },
          { name: 'Cheeseburger', note: 'Ost, iceberg, tomat, agurk, rå løg, burgerdressing, mayo', price: [77, 97] },
          { name: 'Baconburger', note: 'Bacon, iceberg, tomat, agurk, rå løg, burgerdressing, mayo', price: [77, 97] },
          { name: 'Bacon cheeseburger', note: 'Bacon, ost, iceberg, tomat, agurk, rå løg, burgerdressing, mayo', price: [82, 102] },
          { name: 'Salsaburger', note: 'Mixed salat, soltørrede tomater, jalapeños, guacamole, aioli, ost, løgring', price: [87, 107] },
          { name: 'Jumboburger', note: 'Som Big burger, men med 2 bøffer', price: [97, 137] },
          { name: 'Dobbelt bacon cheese', note: 'Som Bacon cheeseburger, men med 2 bøffer, 2 x ost og 2 x bacon', price: [123, 163] },
        ],
      },
      {
        title: 'Kylling og ribben',
        items: [
          { name: 'Kyllingburger', note: 'Paneret inderfilet, bacon, mixed salat, tomat, agurk, karrydressing, løg', price: 87 },
          { name: 'Kylling nachoburger', note: 'Kylling-nachobøf, bacon, mixed salat, tomat, agurk, karrydressing, løg', price: 97 },
          { name: 'Ribbensburger', note: 'Mixed salat, rødkål, syltet agurk, mayo', price: 77 },
          { name: 'Ekstra ost eller bacon', price: 13, plus: true },
        ],
      },
    ],
  },
  {
    id: 'snacks',
    name: 'Snackkurve',
    intro: 'Vælg dyp til kurven: mayo, barbecue eller hvidløg.',
    groups: [
      {
        title: 'Kurve',
        items: [
          { name: 'Kurv 1', note: '2 mozzarella sticks, 1 southern fried chicken, 2 løgringe, 1 kyllingenugget, 4 crisscuts, 1 dyp', price: 75 },
          { name: 'Kurv 2', note: '2 mozzarella sticks, 1 southern fried chicken, 4 løgringe, 2 kyllingenuggets, 4 crisscuts, 2 chili cheese, 2 dyp', price: 95 },
          { name: 'Kurv 3', note: '3 mozzarella sticks, 2 southern fried chicken, 4 løgringe, 4 kyllingenuggets, 6 crisscuts, 3 chili cheese, 1 jalapeño cheddar, 2 BBQ wings, 2 dyp', price: 149 },
        ],
      },
      {
        title: 'Favoritter, vælg én',
        items: [
          { name: '8 chili cheese', price: 69 },
          { name: '8 mozzarella sticks', price: 69 },
          { name: '3 jalapeños cheddar', price: 69 },
          { name: '5 BBQ wings', price: 69 },
          { name: '10 løgringe', price: 69 },
          { name: '3 southern fried chicken', price: 69 },
          { name: '8 kyllingenuggets', price: 69 },
        ],
      },
    ],
  },
  {
    id: 'kylling',
    name: 'Kylling og retter',
    intro: 'Spydstegt kylling er klar ca. kl. 17.30. Bestil den inden kl. 15.',
    tilbud: 'Gør din pita til en menu',
    groups: [
      {
        title: 'Kylling',
        cols: ['Alene', 'Med fritter'],
        items: [
          { name: '½ spydstegt kylling', note: 'Frisk, stegt på spyd', price: [94, 109] },
          { name: '½ grillkylling', note: 'Fra frituren', price: [89, 104] },
        ],
      },
      {
        title: 'Pita',
        items: [
          { name: 'Pita', note: 'Kebab eller kylling, salat, tomat, agurk, rå løg, crème fraîche', price: 69 },
          { name: 'Pita MEGA', note: 'Kebab eller kylling, salat, tomat, agurk, rå løg, crème fraîche', price: 89 },
          { name: 'Ærter, majs eller jalapeños', price: 7, plus: true },
        ],
      },
      {
        title: 'Retter',
        items: [
          { name: 'Herregårdsbøf', note: 'Pommes frites, ærter og bearnaise', price: 105 },
          { name: 'Skinkeschnitzel', note: 'Pommes frites, ærter og bearnaise', price: 99 },
          { name: 'Fiskefilet', note: 'Pommes frites', price: 85 },
        ],
      },
      {
        title: 'Små retter',
        items: [
          { name: 'Husets skinketoast', price: 33 },
          { name: 'Kæmpe forårsrulle', price: 35 },
        ],
      },
    ],
  },
  {
    id: 'poelser',
    name: 'Pølser',
    groups: [
      {
        items: [
          { name: 'Rød pølse', price: 29 },
          { name: 'Ristet pølse', price: 29 },
          { name: 'Medister eller frankfurter', price: 39 },
          { name: 'Fransk hotdog', price: 33 },
          { name: 'Hotdog', note: 'Rød eller ristet', price: 36 },
          { name: 'Hotdog', note: 'Med medister eller frankfurter', price: 46 },
        ],
      },
      {
        title: 'Brød til',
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
    id: 'sandwich',
    name: 'Bøfsandwich',
    tilbud: 'Gør den til en menu',
    groups: [
      {
        cols: beef,
        items: [
          { name: 'Bøfsandwich', note: 'Sennep, ketchup, remoulade, syltede agurker, rå løg, ristede løg og engelsk sovs', price: [69, 89] },
          { name: 'Bøfsandwich med brun sovs', note: 'Som bøfsandwich, med brun sovs', price: [79, 99] },
        ],
      },
    ],
  },
  {
    id: 'mix',
    name: 'Mix og tilbehør',
    intro: 'Lille mix er med 1 valgfri dyp, stor mix med 2. Dressing kommer ved siden af.',
    groups: [
      {
        title: 'Mix',
        cols: size,
        items: [
          { name: 'Nuggetmix', note: '5 eller 10 nuggets', price: [68, 98] },
          { name: 'Pølsemix', note: 'Karryketchup, rå løg', price: [68, 98] },
          { name: 'Kebabmix', note: 'Salat, crème fraîche, rå løg', price: [68, 98] },
          { name: 'Frikadellemix', note: 'Remoulade, rå løg', price: [68, 98] },
        ],
      },
      {
        title: 'Tilbehør',
        cols: size,
        items: [
          { name: 'Pommes frites', price: [39, 49] },
          { name: 'Salat', price: [39, 49] },
        ],
      },
      {
        title: 'Dyp og dip',
        items: [
          { name: 'Dyp', note: 'Agurkesalat, remoulade, ketchup, pom-sauce, mayo, karryketchup, sennep', price: 7 },
          { name: 'Dip', note: 'Aioli, smoked BBQ, chili mayo med flere', price: 7 },
        ],
      },
    ],
  },
  {
    id: 'boern',
    name: 'Børnemenu',
    intro: 'Til børn under 6 år. Alle børnemenuer er med pommes frites, 1 juice og 1 dyp.',
    groups: [
      {
        items: [
          { name: 'Børne pølsemix', note: 'Pølsestykker', price: 55 },
          { name: 'Børne nuggetmix', note: '4 kyllingenuggets', price: 55 },
          { name: 'Børne frikadellemix', note: '5 minifrikadeller', price: 55 },
          { name: 'Børne fiskefilet', note: '1 fiskefilet', price: 65 },
          { name: 'Børneburger', note: 'Salat, tomat, agurk, mayo, burgerdressing', price: 65 },
          { name: 'Børnesandwich', note: 'Ketchup, remoulade, syltet agurk, ristede løg', price: 65 },
        ],
      },
      {
        title: 'Uden menu',
        items: [
          { name: 'Børneburger', note: 'Salat, tomat, agurk, burgerdressing, mayo', price: 50 },
          { name: 'Børnesandwich', note: 'Ketchup, remoulade, syltet agurk, ristede løg', price: 50 },
        ],
      },
    ],
  },
  {
    id: 'drikke',
    name: 'Drikkevarer',
    groups: [
      {
        items: [
          { name: 'Kildevand, 0,5 l', price: 20 },
          { name: 'Sodavand, 0,5 l', price: 25 },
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

/** Holder tal og ord sammen, så "2 løgringe" ikke deles over to linjer. */
export const note = (s: string) => s.replace(/(\d)( x)? (?=\p{L})/gu, (_, n, x) => `${n}${x ? '\u00a0x' : ''}\u00a0`);

/** Slår en ret op, så prissedlerne på forsiden altid følger menukortet. */
export const ret = (id: string, name: string) => {
  const i = menu.find((c) => c.id === id)?.groups.flatMap((g) => g.items).find((x) => x.name === name);
  if (!i) throw new Error(`Fandt ikke "${name}" i "${id}"`);
  return { ...i, fra: Array.isArray(i.price) ? i.price[0] : i.price };
};
