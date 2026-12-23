// De 5 menuskærme. Retter og priser hentes fra site.ts, så de kun skal rettes ét sted.
import { menu, type Group } from './site';

const g = (id: string, i: number, title?: string): Group => {
  const group = menu.find((c) => c.id === id)?.groups[i];
  if (!group) throw new Error(`Skærm: fandt ikke gruppe ${i} i "${id}"`);
  return { ...group, title: title ?? group.title };
};
const intro = (id: string) => menu.find((c) => c.id === id)!.intro!;

export type Skaerm = { title: string; note?: string; tilbud?: { pris: string; titel: string; tekst: string }; cols: [Group[], Group[]] };
const tilbud = { pris: '+49 kr.', titel: 'Gør den til en menu', tekst: 'Med pommes frites og en halv liter sodavand' };
export const skaerme: Skaerm[] = [
  { title: 'Burgere', note: 'Sulten? Tag den store med 250 g bøf.', tilbud, cols: [[g('burgere', 0, 'Oksebøf')], [g('burgere', 1)]] },
  { title: 'Kylling, bøfsandwich og pita', note: 'Spydstegt kylling er klar ca. kl. 17.30. Bestil inden kl. 15.', cols: [[g('kylling', 0), g('sandwich', 0, 'Bøfsandwich')], [{ ...g('kylling', 1), items: [...g('kylling', 1).items, { name: 'Menu til pita eller bøfsandwich', note: tilbud.tekst, price: 49, plus: true }] }, g('kylling', 2)]] },
  { title: 'Pølser og mix', note: 'Lille mix er med 1 dyp, stor mix med 2.', cols: [[g('poelser', 0, 'Pølser'), g('poelser', 1)], [g('mix', 0), g('mix', 1)]] },
  { title: 'Snackkurve', note: intro('snacks'), cols: [[g('snacks', 0), g('kylling', 3)], [g('snacks', 1), g('mix', 2)]] },
  { title: 'Børnemenu og drikkevarer', note: 'Børnemenuer er med pommes frites, 1 juice og 1 dyp. Til børn under 6 år.', cols: [[g('boern', 0, 'Børnemenu')], [g('drikke', 0, 'Drikkevarer'), g('boern', 1, 'Børn uden menu')]] },
];
