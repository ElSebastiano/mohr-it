/* Produktdaten für den Produktfinder – Grundlage: Mohr_IT_Unternehmensdossier.md, Abschnitt 2 (Produkte und Leistungsbereiche) */
window.MOHR_PRODUCT_DATA = [
  {
    name: "GaebGetter",
    formats: ["gaeb"],
    tasks: ["ausschreibung-lesen"],
    targets: ["bauunternehmen", "planungsbuero", "vergabestelle"],
    desc: "Liest GAEB-Ausschreibungs- und Angebotsdateien zuverlässig ein.",
    url: "produkte.html#gaeb"
  },
  {
    name: "GaebWriter",
    formats: ["gaeb"],
    tasks: ["angebot-bearbeiten"],
    targets: ["bauunternehmen", "planungsbuero"],
    desc: "Erstellt und exportiert GAEB-Angebotsdateien für die Vergabe.",
    url: "produkte.html#gaeb"
  },
  {
    name: "GaebStudio",
    formats: ["gaeb"],
    tasks: ["ausschreibung-lesen", "angebot-bearbeiten"],
    targets: ["bauunternehmen", "planungsbuero", "vergabestelle"],
    desc: "Kombiniertes Lesen, Bearbeiten und Konvertieren von GAEB-Daten in einem Werkzeug.",
    url: "produkte.html#gaeb"
  },
  {
    name: "XRechnungStudio",
    formats: ["xrechnung"],
    tasks: ["rechnung-erstellen"],
    targets: ["buchhaltung", "bauunternehmen", "vergabestelle"],
    desc: "Erstellt, prüft und bearbeitet elektronische Rechnungen im XRechnung-Format.",
    url: "produkte.html#xrechnung"
  },
  {
    name: "DatanormGetter",
    formats: ["datanorm"],
    tasks: ["artikeldaten-austauschen"],
    targets: ["handel", "bauunternehmen"],
    desc: "Liest DATANORM-Artikel- und Stammdaten zur Weiterverarbeitung ein.",
    url: "produkte.html#datanorm"
  },
  {
    name: "DatanormStudio",
    formats: ["datanorm"],
    tasks: ["artikeldaten-austauschen", "daten-konvertieren"],
    targets: ["handel", "bauunternehmen", "it-abteilung"],
    desc: "Bearbeitet und konvertiert DATANORM-Datensätze umfassend.",
    url: "produkte.html#datanorm"
  },
  {
    name: "eCatReader",
    formats: ["bmecat"],
    tasks: ["katalog-lesen"],
    targets: ["handel", "it-abteilung"],
    desc: "Liest elektronische Produktkataloge im BMEcat- und ETIM-Format.",
    url: "produkte.html#bmecat"
  },
  {
    name: "DaWan",
    formats: ["datev"],
    tasks: ["daten-konvertieren"],
    targets: ["buchhaltung", "it-abteilung"],
    desc: "Übergibt bzw. konvertiert Daten im DATEV-nahen Umfeld.",
    url: "produkte.html#datev"
  },
  {
    name: "Individuelle Datenkonvertierung",
    formats: ["gaeb", "xrechnung", "datanorm", "bmecat", "datev"],
    tasks: ["daten-konvertieren"],
    targets: ["bauunternehmen", "planungsbuero", "vergabestelle", "handel", "buchhaltung", "it-abteilung"],
    desc: "Individuelle Softwareanpassung, wenn Standardprodukte einen Sonderfall nicht abdecken.",
    url: "loesungen.html#individuell"
  }
];
