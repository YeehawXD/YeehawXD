// De 5 menuskærme. Retter og priser hentes fra site.ts, så de kun skal rettes ét sted.
import { clock, menu, menuTilbud, site, type Group } from './site';

const g = (id: string, i: number, title?: string): Group => {
  const group = menu.find((c) => c.id === id)?.groups[i];
  if (!group) throw new Error(`Skærm: fandt ikke gruppe ${i} i "${id}"`);
  return { ...group, title: title ?? group.title };
};
const pita = g('kylling', 1);

/** titel: én linje pr. ord i det mørke felt. fakta: det store nederst i feltet.
 *  motiv: hvad billedet i det mørke felt skal vise (skaerm-1.jpg). ekstra: et billede til, nederst i kolonne 0 eller 1 (skaerm-2b.jpg). */
export type Skaerm = { titel: string[]; fakta: { stort: string; tekst: string }; motiv: string; ekstra?: { kol: 0 | 1; motiv: string }; cols: [Group[], Group[]] };
export const skaerme: Skaerm[] = [
  {
    titel: ['Burgere'],
    motiv: 'Burger',
    fakta: { stort: `+${menuTilbud.pris},-`, tekst: `Gør burger eller bøfsandwich til en menu. ${menuTilbud.tekst}.` },
    cols: [[g('burgere', 0, 'Oksebøf')], [g('burgere', 1), g('sandwich', 0, 'Bøfsandwich')]],
  },
  {
    titel: ['Kylling', 'og pita'],
    motiv: 'Spydstegt kylling',
    ekstra: { kol: 1, motiv: 'Herregårdsbøf' },
    fakta: { stort: `Kl. ${clock(site.chicken.ready)}`, tekst: `Så er den spydstegte kylling klar. Bestil inden kl. ${clock(site.chicken.orderBy)}.` },
    cols: [
      [g('kylling', 0), { ...pita, items: [...pita.items, { name: 'Pita som menu', note: menuTilbud.tekst, price: menuTilbud.pris, plus: true }] }],
      [g('kylling', 2), g('kylling', 3)],
    ],
  },
  {
    titel: ['Pølser', 'og mix'],
    motiv: 'Hotdog',
    fakta: { stort: 'Vælg dyp', tekst: 'Lille mix er med 1 dyp, stor mix med 2. Dressing kommer ved siden af.' },
    cols: [[g('poelser', 0, 'Pølser'), g('poelser', 1)], [g('mix', 0), g('mix', 1)]],
  },
  {
    titel: ['Snack-', 'kurve'],
    motiv: 'Snackkurv',
    ekstra: { kol: 1, motiv: 'Løgringe og chili cheese' },
    fakta: { stort: 'Vælg dyp', tekst: 'Mayo, barbecue eller hvidløg til kurven.' },
    cols: [[g('snacks', 0), g('mix', 2)], [g('snacks', 1)]],
  },
  {
    titel: ['Børn og', 'drikke'],
    motiv: 'Børnemenu',
    ekstra: { kol: 0, motiv: 'Sodavand og Cocio' },
    fakta: { stort: 'Med det hele', tekst: 'Børnemenuer er med pommes frites, 1 juice og 1 dyp. Til børn under 6 år.' },
    cols: [[g('boern', 0, 'Børnemenu')], [g('drikke', 0, 'Drikkevarer'), g('boern', 1, 'Uden menu')]],
  },
];
