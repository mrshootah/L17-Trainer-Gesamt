export interface Example {
  latin: string;
  german: string;
  note?: string;
}

export interface GrammarTable {
  headers: string[];
  rows: string[][];
}

export interface Exercise {
  id: string;
  type: 'multiple-choice' | 'cloze' | 'dropdown';
  question: string;
  latin?: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface GrammarSection {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
  tables?: GrammarTable[];
  examples?: Example[];
  subsections?: GrammarSection[];
  exercises?: Exercise[];
}

export const grammarData: GrammarSection[] = [
  {
    id: "l17-master",
    title: "Lektion 17: Gesamtpaket",
    content: ["Hier findest du alle Inhalte und Übungen der Lektion 17 zusammengefasst. Nutze den 'Trainer', um alle Übungen dieser Lektion nacheinander zu absolvieren."],
    subsections: [
      {
        id: "passiv-grundlagen",
        title: "Das Passiv (Präsens, Imperfekt, Futur)",
        content: [
          "Die Passivformen werden aus den gleichen Bauelementen wie die Aktivformen gebildet: Präsensstamm, Tempuszeichen (im Imperfekt und Futur) und Personalendung.",
          "Die Aktiv- und Passivformen unterscheiden sich nur durch die Personalendung."
        ],
        subsections: [
          {
            id: "passiv-endungen",
            title: "Die Passiv-Endungen",
            content: ["Statt der aktiven Endungen (-m/o, -s, -t, -mus, -tis, -nt) treten im Passiv folgende Endungen auf:"],
            tables: [
              {
                headers: ["Person", "Endung Singular", "Endung Plural"],
                rows: [
                  ["1. Pers.", "-or / -r", "-mur"],
                  ["2. Pers.", "-ris", "-minī"],
                  ["3. Pers.", "-tur", "-ntur"]
                ]
              }
            ]
          },
          {
            id: "passiv-infinitiv",
            title: "Der Passiv-Infinitiv",
            content: [
              "In der ā-, ē- und ī-Konjugation lautet die Endung -rī.",
              "In der konsonantischen Konjugation (inkl. i-Erweiterung) lautet die Endung -ī."
            ],
            examples: [
              { latin: "vocā-rī", german: "gerufen (zu) werden" },
              { latin: "monē-rī", german: "gemahnt (zu) werden" },
              { latin: "audī-rī", german: "gehört (zu) werden" },
              { latin: "mitt-ī", german: "geschickt (zu) werden" },
              { latin: "cap-ī", german: "ergriffen (zu) werden" }
            ],
            exercises: [
              {
                id: "ex-inf-1",
                type: "dropdown",
                question: "Was ist der Passiv-Infinitiv von 'vincere' (besiegen)?",
                options: ["vinceri", "vinciri", "vinci"],
                correctAnswer: "vinci",
                explanation: "Vincere gehört zur konsonantischen Konjugation, daher lautet der Infinitiv Passiv 'vinci'."
              }
            ]
          }
        ]
      },
      {
        id: "passiv-zeiten",
        title: "Die Zeiten im Passiv",
        content: ["Die Bildung folgt dem System der Aktiv-Zeiten, nutzt aber Passiv-Endungen."],
        subsections: [
          {
            id: "praesens-passiv",
            title: "Präsens Passiv",
            content: ["Beispiel: ā-Konjugation (vocāre)"],
            tables: [
              {
                headers: ["Person", "Singular", "Plural"],
                rows: [
                  ["1. Pers.", "voc-or (ich werde gerufen)", "vocā-mur (wir werden gerufen)"],
                  ["2. Pers.", "vocā-ris (du wirst gerufen)", "vocā-minī (ihr werdet gerufen)"],
                  ["3. Pers.", "vocā-tur (er wird gerufen)", "vocā-ntur (sie werden gerufen)"]
                ]
              }
            ],
            exercises: [
              {
                id: "ex-prae-1",
                type: "cloze",
                question: "Vervollständige: Wir werden bewegt (movēre).",
                latin: "movē-",
                correctAnswer: "mur",
                explanation: "-mur ist die Endung für die 1. Person Plural Passiv."
              }
            ]
          },
          {
            id: "imperfekt-passiv",
            title: "Imperfekt Passiv",
            content: ["Kennzeichen: -bā-"],
            tables: [
              {
                headers: ["Person", "Singular (vocāre)", "Singular (monēre)"],
                rows: [
                  ["1. Pers.", "vocā-ba-r", "monē-ba-r"],
                  ["2. Pers.", "vocā-bā-ris", "monē-bā-ris"],
                  ["3. Pers.", "vocā-bā-tur", "monē-bā-tur"]
                ]
              }
            ],
            exercises: [
              {
                id: "ex-imp-1",
                type: "multiple-choice",
                question: "Was bedeutet 'vincēbāmur'?",
                options: ["wir besiegten", "wir werden besiegt", "wir wurden besiegt"],
                correctAnswer: "wir wurden besiegt",
                explanation: "-ba- zeigt das Imperfekt an, -mur das Passiv (wir)."
              }
            ]
          },
          {
            id: "futur-passiv",
            title: "Futur Passiv",
            content: [
              "ā- und ē-Konjugation: b-Futur (-bor, -beris, -bitur...)",
              "ī- und kons. Konjugation: a/e-Futur (-ar, -ēris, -ētur...)"
            ],
            tables: [
              {
                headers: ["Person", "ā-Konj. (vocāre)", "ī-Konj. (audīre)"],
                rows: [
                  ["1. Pers.", "vocā-b-or", "audi-a-r"],
                  ["2. Pers.", "vocā-be-ris", "audi-ē-ris"],
                  ["3. Pers.", "vocā-bi-tur", "audi-ē-tur"]
                ]
              }
            ],
            exercises: [
              {
                id: "ex-fut-1",
                type: "dropdown",
                question: "Unterscheide: Was ist Futur Passiv?",
                options: ["vocāris", "vocāberis", "vocābāris"],
                correctAnswer: "vocāberis",
                explanation: "vocāberis (du wirst gerufen werden) ist Futur, vocāris ist Präsens, vocābāris ist Imperfekt."
              }
            ]
          }
        ]
      },
      {
        id: "passiv-verwendung",
        title: "Verwendung des Passivs",
        content: [
          "Das Passiv (die 'Leideform') wird verwendet, wenn nicht der Urheber einer Handlung, sondern ein Vorgang oder Geschehen betont werden soll.",
          "Wenn bei einem Passiv-Satz der Urheber genannt wird, steht er mit der Präposition ā / ab im Ablativ (Ablativus auctoris)."
        ],
        examples: [
          { latin: "Dominus nūntiō terrētur.", german: "Der Herr wird durch die Nachricht erschreckt." },
          { latin: "Urbs ab hostibus capitur.", german: "Die Stadt wird von den Feinden erobert." }
        ],
        exercises: [
          {
            id: "ex-use-1",
            type: "multiple-choice",
            question: "Wie wird die handelnde Person im Passiv-Satz ausgedrückt?",
            options: ["Akkusativ", "ā/ab + Ablativ", "Dativ"],
            correctAnswer: "ā/ab + Ablativ",
            explanation: "Der 'Ablativus auctoris' gibt mit ā/ab den Urheber der Handlung an."
          }
        ]
      },
      {
        id: "unterscheidung",
        title: "Formen unterscheiden",
        content: [
          "Im Lateinischen musst du zur Unterscheidung von Futur Aktiv und Präsens Passiv genau auf die Tempuszeichen und Endungen achten."
        ],
        examples: [
          { latin: "temptā-bi-t", german: "Er wird angreifen.", note: "Futur Aktiv" },
          { latin: "temptā-tur", german: "Er wird angegriffen.", note: "Präsens Passiv" }
        ],
        exercises: [
          {
            id: "ex-diff-1",
            type: "dropdown",
            question: "Was bedeutet 'vincētur'?",
            options: ["er wird siegen", "er besiegt", "er wird besiegt werden"],
            correctAnswer: "er wird besiegt werden",
            explanation: "vincētur ist Futur I Passiv (kons. Konjugation)."
          }
        ]
      },
      {
        id: "vokabeln-l17-neu",
        title: "Neue Vokabeln (L17)",
        content: ["Vokabeln, die in Lektion 17 neu eingeführt werden."],
        exercises: [
          { id: "vok-neu-1", type: "dropdown", question: "campus", options: ["das Feld", "der Berg", "das Haus", "der Hafen"], correctAnswer: "das Feld", explanation: "Auch: der freie Platz, die Ebene" },
          { id: "vok-neu-2", type: "dropdown", question: "contendere", options: ["eilen", "schlafen", "essen", "bleiben"], correctAnswer: "eilen", explanation: "Auch: sich anstrengen, kämpfen" },
          { id: "vok-neu-3", type: "dropdown", question: "salūtem dīcere", options: ["grüßen", "retten", "heilen", "danken"], correctAnswer: "grüßen", explanation: "Eigentlich: das Heil sagen" },
          { id: "vok-neu-4", type: "dropdown", question: "littera", options: ["der Buchstabe", "das Buch", "die Liste", "der Leser"], correctAnswer: "der Buchstabe", explanation: "" },
          { id: "vok-neu-5", type: "dropdown", question: "litterae (Pl.)", options: ["der Brief", "die Blumen", "die Freiheit", "das Gesetz"], correctAnswer: "der Brief", explanation: "Auch: die Literatur, die Wissenschaft" },
          { id: "vok-neu-6", type: "dropdown", question: "legere", options: ["lesen", "laufen", "lieben", "lösen"], correctAnswer: "lesen", explanation: "Auch: auswählen" },
          { id: "vok-neu-7", type: "dropdown", question: "interficere", options: ["töten", "interessieren", "einmischen", "bauen"], correctAnswer: "töten", explanation: "Auch: vernichten" },
          { id: "vok-neu-8", type: "dropdown", question: "commovēre", options: ["bewegen", "gemeinsam sein", "kommen", "wohnen"], correctAnswer: "bewegen", explanation: "Auch: veranlassen" },
          { id: "vok-neu-9", type: "dropdown", question: "tālis", options: ["ein solcher", "tief", "alle", "groß"], correctAnswer: "ein solcher", explanation: "Auch: derartig, so beschaffen" },
          { id: "vok-neu-10", type: "dropdown", question: "ācer", options: ["heftig", "ackerreich", "sauer", "bitter"], correctAnswer: "heftig", explanation: "Auch: energisch, scharf" },
          { id: "vok-neu-11", type: "dropdown", question: "abīre", options: ["weggehen", "ankommen", "aufstehen", "zuhören"], correctAnswer: "weggehen", explanation: "" },
          { id: "vok-neu-12", type: "dropdown", question: "omnia (n. Pl.)", options: ["alles", "viele", "einige", "nichts"], correctAnswer: "alles", explanation: "" },
          { id: "vok-neu-13", type: "dropdown", question: "movēre", options: ["bewegen", "bleiben", "mahen", "meiden"], correctAnswer: "bewegen", explanation: "Auch: beeindrucken" },
          { id: "vok-neu-14", type: "dropdown", question: "augēre", options: ["vergrößern", "sehen", "wagen", "helfen"], correctAnswer: "vergrößern", explanation: "Auch: vermehren" },
          { id: "vok-neu-15", type: "dropdown", question: "tempus", options: ["die Zeit", "der Tempel", "der Versuch", "der Sturm"], correctAnswer: "die Zeit", explanation: "Auch: die günstige Zeit, die Umstände" },
          { id: "vok-neu-16", type: "dropdown", question: "amplus", options: ["bedeutend", "voll", "weit", "alt"], correctAnswer: "bedeutend", explanation: "Auch: groß, weit" },
          { id: "vok-neu-17", type: "dropdown", question: "vel", options: ["oder", "vielleicht", "schnell", "sehr"], correctAnswer: "oder", explanation: "Auch: oder sogar" },
          { id: "vok-neu-18", type: "dropdown", question: "officium", options: ["der Dienst", "die Stadt", "das Opfer", "das Werk"], correctAnswer: "der Dienst", explanation: "Auch: die Pflicht, das Pflichtgefühl" },
          { id: "vok-neu-19", type: "dropdown", question: "ferrum", options: ["das Eisen", "das Tier", "die Treue", "die Frucht"], correctAnswer: "das Eisen", explanation: "Auch: die Waffe" },
          { id: "vok-neu-20", type: "dropdown", question: "nōmen", options: ["der Name", "die Zahl", "der Mensch", "das Licht"], correctAnswer: "der Name", explanation: "" },
          { id: "vok-neu-21", type: "dropdown", question: "mīrus", options: ["erstaunlich", "mild", "elend", "verwirrt"], correctAnswer: "erstaunlich", explanation: "Auch: sonderbar, wunderbar" },
          { id: "vok-neu-22", type: "dropdown", question: "prōcēdere", options: ["vorrücken", "verkaufen", "versprechen", "fordern"], correctAnswer: "vorrücken", explanation: "Auch: gehen, vorwärtsgehen" },
          { id: "vok-neu-23", type: "dropdown", question: "sinere", options: ["lassen", "singen", "fühlen", "sitzen"], correctAnswer: "lassen", explanation: "Auch: zulassen, erlauben" },
          { id: "vok-neu-24", type: "dropdown", question: "minimē", options: ["überhaupt nicht", "ein wenig", "manchmal", "immer"], correctAnswer: "überhaupt nicht", explanation: "Auch: am wenigsten" },
          { id: "vok-neu-25", type: "dropdown", question: "perterrēre", options: ["erschrecken", "besiegen", "erreichen", "verbergen"], correctAnswer: "erschrecken", explanation: "Auch: einschüchtern" },
          { id: "vok-neu-26", type: "dropdown", question: "immō", options: ["im Gegenteil", "jetzt", "hier", "dort"], correctAnswer: "im Gegenteil", explanation: "Auch: ja sogar" },
          { id: "vok-neu-27", type: "dropdown", question: "mox", options: ["bald", "nie", "oft", "vorgestern"], correctAnswer: "bald", explanation: "" },
          { id: "vok-neu-28", type: "dropdown", question: "metuere", options: ["fürchten", "messen", "schicken", "ändern"], correctAnswer: "fürchten", explanation: "Auch: sich fürchten" },
          { id: "vok-neu-29", type: "dropdown", question: "vinculum", options: ["das Band", "der Wein", "der Weg", "das Leben"], correctAnswer: "das Band", explanation: "Auch: der Strick, die Fessel; Pl. das Gefängnis" },
          { id: "vok-neu-30", type: "dropdown", question: "līber", options: ["frei", "das Buch", "die Waage", "das Kind"], correctAnswer: "frei", explanation: "" },
          { id: "vok-neu-31", type: "dropdown", question: "certus", options: ["sicher", "bekannt", "kurz", "lang"], correctAnswer: "sicher", explanation: "Auch: gewiss" },
          { id: "vok-neu-32", type: "dropdown", question: "invenīre", options: ["finden", "kommen", "gehen", "bleiben"], correctAnswer: "finden", explanation: "Auch: erfinden" },
          { id: "vok-neu-33", type: "dropdown", question: "pār", options: ["gleich", "bereit", "arm", "rein"], correctAnswer: "gleich", explanation: "Auch: ebenbürtig" }
        ]
      },
      {
        id: "vokabeln-l17-wdh",
        title: "Wiederholungsvokabeln (L17)",
        content: ["Vokabeln aus früheren Lektionen, die in L17 wiederholt werden."],
        exercises: [
          { id: "vok-wdh-1", type: "dropdown", question: "ā / ab (+ Abl.)", options: ["von", "nach", "mit", "wegen"], correctAnswer: "von", explanation: "Auch: von ... her" },
          { id: "vok-wdh-2", type: "dropdown", question: "mittere", options: ["schicken", "machen", "sehen", "hören"], correctAnswer: "schicken", explanation: "Auch: werfen" },
          { id: "vok-wdh-3", type: "dropdown", question: "numquam", options: ["nie", "immer", "oft", "heute"], correctAnswer: "nie", explanation: "Auch: niemals" },
          { id: "vok-wdh-4", type: "dropdown", question: "capere", options: ["nehmen", "fassen", "werfen", "bauen"], correctAnswer: "nehmen", explanation: "Auch: ergreifen, fangen, erobern" },
          { id: "vok-wdh-5", type: "dropdown", question: "mors", options: ["der Tod", "die Mauer", "die Sitte", "das Maß"], correctAnswer: "der Tod", explanation: "" },
          { id: "vok-wdh-6", type: "dropdown", question: "salūs", options: ["die Gesundheit", "die Sonne", "der Saal", "das Salz"], correctAnswer: "die Gesundheit", explanation: "Auch: die Rettung, das Glück, der Gruß" },
          { id: "vok-wdh-7", type: "dropdown", question: "ut", options: ["wie", "und", "aber", "weil"], correctAnswer: "wie", explanation: "" },
          { id: "vok-wdh-8", type: "dropdown", question: "fugere", options: ["fliehen", "fragen", "freuen", "folgen"], correctAnswer: "fliehen", explanation: "Auch: entfliehen, meiden" },
          { id: "vok-wdh-9", type: "dropdown", question: "accidere", options: ["geschehen", "töten", "fallen", "schneiden"], correctAnswer: "geschehen", explanation: "Auch: sich ereignen" },
          { id: "vok-wdh-10", type: "dropdown", question: "amīcus", options: ["der Freund", "die Liebe", "das Jahr", "der Geist"], correctAnswer: "der Freund", explanation: "" },
          { id: "vok-wdh-11", type: "dropdown", question: "audīre", options: ["hören", "wagen", "helfen", "vermehren"], correctAnswer: "hören", explanation: "" },
          { id: "vok-wdh-12", type: "dropdown", question: "clāmāre", options: ["rufen", "schließen", "pflügen", "waschen"], correctAnswer: "rufen", explanation: "Auch: laut rufen, schreien" },
          { id: "vok-wdh-13", type: "dropdown", question: "cōgitāre", options: ["denken", "zusammenkommen", "bewegen", "wünschen"], correctAnswer: "denken", explanation: "Auch: nachdenken, beabsichtigen" },
          { id: "vok-wdh-14", type: "dropdown", question: "cōnsilium", options: ["der Plan", "der Trost", "das Konsulat", "die Versammlung"], correctAnswer: "der Plan", explanation: "Auch: die Beratung, der Beschluss, der Rat" },
          { id: "vok-wdh-15", type: "dropdown", question: "dēbēre", options: ["müssen", "geben", "zerstören", "sagen"], correctAnswer: "müssen", explanation: "Auch: sollen, schulden" },
          { id: "vok-wdh-16", type: "dropdown", question: "dīcere", options: ["sagen", "führen", "geben", "tun"], correctAnswer: "sagen", explanation: "Auch: sprechen" },
          { id: "vok-wdh-17", type: "dropdown", question: "habēre", options: ["haben", "bewohnen", "tragen", "drängen"], correctAnswer: "haben", explanation: "Auch: halten" },
          { id: "vok-wdh-18", type: "dropdown", question: "laudāre", options: ["loben", "waschen", "spielen", "lassen"], correctAnswer: "loben", explanation: "" },
          { id: "vok-wdh-19", type: "dropdown", question: "māter", options: ["die Mutter", "das Meer", "der Stoff", "das Maß"], correctAnswer: "die Mutter", explanation: "" },
          { id: "vok-wdh-20", type: "dropdown", question: "mīles", options: ["der Soldat", "tausend", "die Mitte", "das Mitleid"], correctAnswer: "der Soldat", explanation: "" },
          { id: "vok-wdh-21", type: "dropdown", question: "nūntius", options: ["der Bote", "der Berg", "der Knoten", "der Abend"], correctAnswer: "der Bote", explanation: "Auch: die Nachricht" },
          { id: "vok-wdh-22", type: "dropdown", question: "omnis", options: ["jeder", "einige", "keiner", "vieler"], correctAnswer: "jeder", explanation: "Auch: ganz; Pl. alle" },
          { id: "vok-wdh-23", type: "dropdown", question: "posse", options: ["können", "setzen", "fordern", "trinken"], correctAnswer: "können", explanation: "" },
          { id: "vok-wdh-24", type: "dropdown", question: "vidēre", options: ["sehen", "leben", "siegen", "begehen"], correctAnswer: "sehen", explanation: "" }
        ]
      },
      {
        id: "buch-uebungen",
        title: "Übungen aus dem Lehrbuch",
        content: ["Originale Übungen aus Lektion 17."],
        exercises: [
          {
            id: "ex-buch-b1",
            type: "dropdown",
            question: "Präsens Passiv oder Futur Aktiv? 'er wird mahnen'",
            options: ["Präsens Passiv", "Futur Aktiv"],
            correctAnswer: "Futur Aktiv",
            explanation: "Im Deutschen ist 'er wird mahnen' Futur Aktiv (Latein: monēbit)."
          },
          {
            id: "ex-buch-b2",
            type: "dropdown",
            question: "Präsens Passiv oder Futur Aktiv? 'wir werden bedroht'",
            options: ["Präsens Passiv", "Futur Aktiv"],
            correctAnswer: "Präsens Passiv",
            explanation: "Im Deutschen ist 'wir werden bedroht' Präsens Passiv (Latein: terrēmur)."
          },
          {
            id: "ex-buch-c1",
            type: "dropdown",
            question: "Bestimme die Form: 'aperiuntur'",
            options: ["Präsens Passiv", "Imperfekt Passiv", "Futur Passiv"],
            correctAnswer: "Präsens Passiv",
            explanation: "Aperiuntur ist 3. Person Plural Präsens Passiv (sie werden geöffnet)."
          },
          {
            id: "ex-buch-c2",
            type: "dropdown",
            question: "Bestimme die Form: 'exspectābi-minī'",
            options: ["Präsens Passiv", "Imperfekt Passiv", "Futur Passiv"],
            correctAnswer: "Futur Passiv",
            explanation: "Das Kennzeichen -bi- zeigt bei der ā-Konjugation das Futur an (ihr werdet erwartet werden)."
          }
        ]
      }
    ]
  }
];
