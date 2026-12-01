/**
 * Sidan /sushi-vasastan: text och frågor. Allt bygger på fakta som redan finns
 * i platser.ts (Odengatan och Hagastaden), meny.json (Qopla) och FAQ_ALLMAN i
 * sidor.ts. Inga nya priser, tider eller adresser.
 */
import type { Faq, Stycke } from "./platser";

export const VASASTAN = {
  titel: "Sushi i Vasastan, Odengatan 62 vid Odenplan | Itamae Sushi",
  beskrivning: "Sushi i Vasastan på Odengatan 62, knappt 250 meter från Odenplan. Öppet 11–21 alla dagar. Blandad sushi från 129 kr, take away och hemleverans.",
  h1: "Sushi i Vasastan",
  ingress: "Itamae Odenplan ligger på Odengatan 62 i Vasastan, ett par hundra meter öster om Odenplan. Här har vi också vårt kontor. Vi har gjort sushi i Stockholm sedan 2000.",
};

export const VASASTAN_STYCKEN: Stycke[] = [
  {
    rubrik: "Var finns sushi i Vasastan?",
    text: [
      "Restaurangen ligger knappt 250 meter från tunnelbanan vid Odenplan, där gröna linjen stannar. Pendeltåget vid Stockholm Odenplan ligger ungefär lika nära. Kommer du från Rådmansgatan på röda linjen är det cirka 500 meter att gå, och från S:t Eriksplan knappt en kilometer.",
      "Bor du kring Norrtullsgatan eller Vanadisplan är det kortare till vår restaurang i Hagastaden, på Norra Stationsgatan 66 vid Norra Stationsparken. Där är menyn och öppettiderna desamma.",
    ],
  },
  {
    rubrik: "När har ni öppet?",
    text: [
      "Köket är igång från klockan elva och stänger 21, alla dagar. Det gäller både Odengatan och Hagastaden. Restaurangen på Odengatan når du på 08-32 70 20.",
    ],
  },
  {
    rubrik: "Vad kostar sushin?",
    text: [
      "Blandad sushi finns i tre storlekar: Nami med åtta bitar för 129 kr, Joo med elva för 159 kr och Toku-Joo med fjorton för 189 kr. Vet du inte vad du vill ha är Joo ett bra ställe att börja. Rullarna kostar 159–185 kr. Rainbow Roll med lax, tonfisk och räkor ovanpå kostar 175 kr och vår egen Itamae Special Roll, med tempurafriterad räka och halstrad laxöring, 185 kr. Vill du bara ha något litet räcker en temaki för 59 kr.",
      "Poké bowls kostar 159–175 kr och finns med rå eller ångkokt lax, tonfisk, kyckling, nötkött, tofu och avokado. Äter du inte fisk finns vegetarisk sushi, Avocado Roll och Tofurulle. Barnmenyn har fyra rätter för 119 kr. Ska ni äta tillsammans räcker Familjesushi från 399 kr till flera.",
    ],
  },
  {
    rubrik: "Hur beställer jag take away?",
    text: [
      "Beställ på Qopla och hämta maten på Odengatan 62. Gör du det innan du går från jobbet står lunchen klar i disken. Observatorielunden ligger runt hörnet, så det går bra att ta med maten dit.",
      "Hemleverans går via Foodora, Wolt och Uber Eats. Vi är kontantfria och tar kort och Swish.",
    ],
  },
];

/** Restaurangerna som visas på sidan, närmast Odenplan först. */
export const VASASTAN_PLATSER = ["odengatan", "hagastaden"];

export const VASASTAN_FAQ: Faq[] = [
  { q: "Var finns sushi i Vasastan?", a: "Itamae Odenplan ligger på Odengatan 62 i Vasastan, knappt 250 meter från tunnelbanan vid Odenplan. Vår restaurang i Hagastaden ligger på Norra Stationsgatan 66, vid Norra Stationsparken." },
  { q: "Vilka öppettider har Itamae vid Odenplan?", a: "Vi har öppet 11.00–21.00 alla dagar i veckan." },
  { q: "Vad kostar sushin?", a: "Blandad sushi kostar 129 kr för åtta bitar, 159 kr för elva och 189 kr för fjorton. Poké bowls kostar 159–175 kr och rullarna 159–185 kr." },
  { q: "Kan jag beställa take away eller hemleverans?", a: "Ja. Beställ på Qopla och hämta i restaurangen, eller få maten levererad via Foodora, Wolt eller Uber Eats." },
  { q: "Hur betalar jag?", a: "Restaurangen är kontantfri. Vi tar kort och Swish." },
];
