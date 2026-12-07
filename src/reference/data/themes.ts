export type ThemeVariant = "a" | "b" | "c" | "d" | "e";

export interface InviteTheme {
  n: string;
  v: ThemeVariant;
  bg: string;
  ac: string;
  tint: string;
  tb: string;
  a: string;
  b: string;
  dt: string;
  dl: string;
  venue: string;
  city: string;
}

export const THEMES: InviteTheme[] = [
  {
    n: "Šalfija",
    v: "a",
    bg: "#FFFAF2",
    ac: "#818263",
    tint: "#F6EAD4",
    tb: "#C2C395",
    a: "Sofija",
    b: "Aleksandar",
    dt: "18 · 07 · 2027",
    dl: "Subota, 18. jul 2027.",
    venue: "Vila Aleksandar",
    city: "Beograd",
  },
  {
    n: "Breskva",
    v: "b",
    bg: "#EFD7CF",
    ac: "#8a5a49",
    tint: "#FFFAF2",
    tb: "#EFD7CF",
    a: "Marija",
    b: "Nikola",
    dt: "05 · 09 · 2027",
    dl: "Subota, 5. septembar 2027.",
    venue: "Dvorac Kulina",
    city: "Novi Sad",
  },
  {
    n: "Ovsena",
    v: "c",
    bg: "#DCD4C1",
    ac: "#5e5f45",
    tint: "#EFD7CF",
    tb: "#DCD4C1",
    a: "Jovana",
    b: "Luka",
    dt: "12 · 06 · 2027",
    dl: "Subota, 12. jun 2027.",
    venue: "Moravski konaci",
    city: "Čačak",
  },
  {
    n: "Med",
    v: "d",
    bg: "#F6EAD4",
    ac: "#818263",
    tint: "#FFFAF2",
    tb: "#F6EAD4",
    a: "Ana",
    b: "Stefan",
    dt: "26 · 09 · 2027",
    dl: "Subota, 26. septembar 2027.",
    venue: "Restoran Zlatni breg",
    city: "Kragujevac",
  },
  {
    n: "Kokos",
    v: "e",
    bg: "#FFFAF2",
    ac: "#b07f6f",
    tint: "#EFD7CF",
    tb: "#FFFAF2",
    a: "Milica",
    b: "Petar",
    dt: "03 · 07 · 2027",
    dl: "Subota, 3. jul 2027.",
    venue: "Hotel Park",
    city: "Zlatibor",
  },
];

export type BubbleDef = [text: string, x: number, y: number, rot: number, bg: string];

export const BD: BubbleDef[] = [
  ["U koliko sati je ceremonija?", -30, -22, -4, "#EFD7CF"],
  ["Gde je sala tačno?", 31, -30, 3, "#C2C395"],
  ["Dolazimo li svi?", -12, 31, 5, "#F6EAD4"],
  ["Može li dete?", 35, 18, -3, "#DDBAAE"],
  ["Šta da obučem?", -37, 10, 3, "#DCD4C1"],
  ["Ima li parking?", 8, -36, -2, "#F6EAD4"],
  ["Dokle se slavi?", 22, 28, 4, "#EFD7CF"],
  ["Ko sedi sa nama?", -24, -8, -5, "#C2C395"],
  ["Može li +1?", 38, -14, 2, "#F6EAD4"],
  ["Je l’ ima prevoza?", -33, 30, -3, "#DDBAAE"],
  ["Gde se parkira?", 14, 12, 4, "#DCD4C1"],
  ["Dolazimo oko pet, može?", -8, -14, -3, "#EFD7CF"],
  ["Kad je odgovor do?", 27, -4, -5, "#C2C395"],
  ["Koja je adresa?", -40, -30, 3, "#F6EAD4"],
];

export const CT: [number, number, number][] = [
  [-23, -17, 0],
  [-23, 17, 0],
  [23, -17, 0],
  [23, 17, 0],
];

/* Mobile card scatter — staggered like desktop, not a flat 2×2 */
export const CTM: [number, number, number][] = [
  [-26, -32, -2],
  [-27, 14, 2],
  [26, -12, 2],
  [27, 34, -2],
];
