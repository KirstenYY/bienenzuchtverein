/* ============================================================
   TERMINE DES VEREINS – hier pflegen!
   Für jeden Termin einen Block { ... } eintragen.
   datum:  "JJJJ-MM-TT"  (z. B. "2027-06-13"), leer lassen "" wenn noch offen
   bis:    optional, letzter Tag bei mehrtägigen Terminen
   zeit, ort, text: frei formulieren
   vorlaeufig: true  → zeigt „Datum vorläufig“ an (wenn das Datum noch nicht fest ist)
   Die Startseite zeigt automatisch den nächsten anstehenden Termin.
   ============================================================ */
const TERMINE = [
  {
    titel: "Weihnachtsmarkt Neuhaus",
    datum: "2026-12-12",
    bis: "2026-12-13",
    zeit: "Uhrzeit folgt",
    ort: "Neuhaus",
    text: "Besuchen Sie unseren Stand: Honig aus Holz, Kerzen aus Bienenwachs – und Imkerinnen und Imker, die gern all Ihre Fragen beantworten.",
    vorlaeufig: true
  },
  {
    titel: "Umwelttage auf Neuhaus",
    datum: "2027-06-05",
    bis: "2027-06-06",
    zeit: "Uhrzeit folgt",
    ort: "Neuhaus",
    text: "Wir zeigen einen Schaukasten mit lebenden Bienen, erklären das Bienenjahr und laden zum Mitmachen ein.",
    vorlaeufig: true
  },
  {
    titel: "Kindersommerfest mit der Gemeinde Heusweiler",
    datum: "2027-07-10",
    zeit: "Uhrzeit folgt",
    ort: "Heusweiler",
    text: "Bienen zum Anfassen (fast): Kerzen rollen, Waben ansehen, Honig probieren – für Kinder und ihre Familien.",
    vorlaeufig: true
  },
  {
    titel: "Mondscheinmarkt",
    datum: "",
    zeit: "",
    ort: "Ort folgt",
    text: "Stimmungsvoller Abendmarkt – wir sind mit Honig und Wachs dabei. Das genaue Datum geben wir bald bekannt.",
    vorlaeufig: true
  }
];
