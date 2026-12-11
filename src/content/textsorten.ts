import type { Aufgabe, AufgabeLuecke, AufgabeMC, Kapitel } from '../types';
import { auswahl, mischen } from '../lib/zufall';

// Grundlage: Textsortenkatalog zur SRDP in der Unterrichtssprache (Stand September 2020).

const abschnitte: Kapitel['abschnitte'] = [
  {
    id: 'ueberblick',
    titel: 'Die 7 Matura-Textsorten',
    text: 'Bei der Matura wählst du eines von drei Themenpaketen und schreibst **zwei Texte** – meist eine **kurze** (270–330 Wörter) und eine **lange** Textsorte (540–660 Wörter). Welche Textsorte verlangt ist, steht immer in der Aufgabe: *Verfasse einen Kommentar.* Wer die Merkmale der Textsorte nicht erfüllt, verliert beim **Inhalt** und bei der **Textstruktur** Punkte.',
    tabelle: {
      kopf: ['Textsorte', 'Worum es geht', 'eigene Meinung?', 'Umfang (Wörter)'],
      zeilen: [
        ['Zusammenfassung', 'Text verkürzt wiedergeben', '**nein**', '270–330'],
        ['Leserbrief', 'auf einen Zeitungstext reagieren', 'ja', '270–330'],
        ['Kommentar', 'pointiert Stellung nehmen, für die Öffentlichkeit', 'ja, klar', '270–330, 405–495 oder 540–660'],
        ['Meinungsrede', 'ein Publikum überzeugen', 'ja, klar', '405–495 oder 540–660'],
        ['Erörterung', 'strittige Frage von mehreren Seiten abwägen', 'ja, begründet am Schluss', '405–495 oder 540–660'],
        ['Textanalyse', 'Sachtext untersuchen: Aufbau, Sprache, Absicht', '**nein**', '405–495 oder 540–660'],
        ['Textinterpretation', 'literarischen Text analysieren und deuten', 'Deutung ja, Geschmacksurteil nein', '540–660'],
      ],
    },
    merke: '**Kontext:** Bei Zusammenfassung, Leserbrief, Kommentar und Meinungsrede gibt die Aufgabe eine **Situation** vor (wer schreibt, für wen, wo erscheint der Text?). Erörterung, Textanalyse und Textinterpretation schreibst du **ohne** besonderen Kontext – keine Anrede, kein Brief.',
  },
  {
    id: 'aufgabe-lesen',
    titel: 'Die Aufgabenstellung richtig lesen',
    text: 'Jede Aufgabe hat denselben Aufbau: **Textsorte** – **Situation** – **Textbeilage** – **Arbeitsaufträge** – **Wortanzahl**. Die Arbeitsaufträge sind dein Bauplan: Jeder Auftrag wird zu einem eigenen Teil deines Textes, meist in der vorgegebenen Reihenfolge. Achte genau auf das **Verb** (den Operator):',
    tabelle: {
      kopf: ['Operator', 'Das musst du tun', 'eigene Wertung?'],
      zeilen: [
        ['wiedergeben, zusammenfassen', 'Inhalt mit eigenen Worten verkürzt darstellen', 'nein'],
        ['darstellen, beschreiben', 'Sachverhalt sachlich und geordnet darlegen', 'nein'],
        ['erklären, erläutern', 'Zusammenhänge verständlich machen: warum? wie?', 'nein'],
        ['analysieren, untersuchen', 'Aufbau, Sprache und Absicht eines Textes mit Belegen herausarbeiten', 'nein'],
        ['interpretieren, deuten', 'Bedeutung eines literarischen Textes erschließen, mit Belegen', 'Deutung'],
        ['bewerten, beurteilen, Stellung nehmen', 'eigenes, begründetes Urteil fällen', 'ja'],
        ['erörtern, sich auseinandersetzen', 'Argumente dafür und dagegen abwägen und Schluss ziehen', 'ja'],
        ['appellieren, auffordern', 'Leser oder Publikum direkt zu einer Handlung bewegen', 'ja'],
      ],
    },
    merke: '**Vor dem Schreiben:** Arbeitsaufträge nummerieren und die Operatoren markieren. Dann für jeden Auftrag Stichwörter aus der Beilage sammeln – so hast du deine Gliederung.',
  },
  {
    id: 'schreibhandlungen',
    titel: 'Schreibhandlungen: die Bausteine',
    text: 'Jede Textsorte setzt sich aus **Schreibhandlungen** zusammen. Wer weiß, welche gerade gefragt ist, schreibt gezielter.',
    tabelle: {
      kopf: ['Schreibhandlung', 'Was sie tut', 'Beispiel'],
      zeilen: [
        ['Deskription (Beschreibung)', 'Zustände und Sachverhalte neutral beschreiben', '*Der Betrieb bildet 40 Lehrlinge aus.*'],
        ['Narration (Bericht, Erzählung)', 'Ereignisse in zeitlicher Folge darstellen', '*Seit März arbeiten die Lehrlinge nur noch vier Tage.*'],
        ['Explikation (Erklärung)', 'Zusammenhänge erklären: Ursache – Folge', '*Weil Fachkräfte fehlen, werben Betriebe um Lehrlinge.*'],
        ['Argumentation', 'überzeugen: These, Gründe, Beispiele, Gegenargumente', '*Dafür spricht, dass … Dagegen lässt sich einwenden …*'],
        ['Rekapitulation (Wiedergabe)', 'eine Quelle neutral wiedergeben', '*Die Autorin betont, die Lehre sei unterschätzt.*'],
        ['Evaluation (Bewertung)', 'einen Sachverhalt nach Kriterien bewerten', '*Das Modell ist vor allem für große Betriebe sinnvoll.*'],
      ],
    },
    merke: 'Der **Appell** ist eine besondere Form der Argumentation: Er spricht die Leser direkt an und will sie zu einer Handlung bewegen – typisch für den Schluss von Leserbrief, Kommentar und Meinungsrede.',
  },
  {
    id: 'zusammenfassung',
    titel: 'Zusammenfassung',
    text: 'Die **Komprimierung** einer Textbeilage: relevante Informationen und die logisch-sachliche Struktur **unter den Gesichtspunkten der Aufgabe**. Leser müssen den Inhalt verstehen, **ohne die Beilage zu kennen**.\n\n– **Einleitung:** Basisinformationen (Textsorte, Titel, Autor, Medium, Datum) und Thema\n– **Hauptteil:** Kernaussagen nach den Arbeitsaufträgen geordnet, nicht Absatz für Absatz\n– **Sprache:** Präsens, eigene Worte, Redewiedergabe im **Konjunktiv I**, verschiedene Redeeinleitungen',
    beispiele: [
      ['Im Bericht „Wenn die Maschine mitdenkt“, erschienen in der Ausgabe 11/2026 der Fachzeitschrift Technik & Beruf, beschreibt Sabine Kreuzer, wie …', 'Einleitung mit Basisinformationen'],
      ['Der Ausbildungsleiter erklärt, die Lehrlinge sähen ihre Fehler sofort.', 'indirekte Rede'],
    ],
    achtung: ['Leider befürchten ältere Fachkräfte, dass … – Das finde ich verständlich.', 'Ältere Fachkräfte befürchten, dass … (keine Wertung, keine Stellungnahme)'],
  },
  {
    id: 'leserbrief',
    titel: 'Leserbrief',
    text: 'Eine **kompakte Meinungsäußerung** als Reaktion auf einen veröffentlichten Text. Du kannst zustimmen, widersprechen, ergänzen oder korrigieren.\n\n– **Anrede:** *Sehr geehrte Redaktion,* / *Sehr geehrter Herr Lindner,*\n– **Einleitung:** Anlass und genauer Bezug – Textsorte, Titel, Autor, Medium, Datum\n– **Hauptteil:** eigene Position mit schlüssiger Begründung\n– **Schluss:** Appell, Bewertung, Fazit oder Ausblick\n– **Schlussformel:** *Mit freundlichen Grüßen* und Name (eventuell Alter, Wohnort)',
    merke: 'Ein **Briefkopf** (Adresse, Ort, Datum) ist bei der Matura nicht nötig. Stil: von sachlich bis polemisch – aber **keine Beschimpfungen oder Beleidigungen**.',
    achtung: ['Hallo, Ihr Artikel ist echt daneben. … Liebe Grüße', 'Sehr geehrte Redaktion, mit Interesse habe ich den Kommentar „…“ gelesen … Mit freundlichen Grüßen'],
  },
  {
    id: 'kommentar',
    titel: 'Kommentar',
    text: 'Eine **journalistische** Textsorte: Du nimmst zu einem öffentlich diskutierten Thema **klar Stellung** und willst die Meinung der Leser beeinflussen – bei der Matura meist in einer Rolle, die vom Thema betroffen ist.\n\n– **Einleitung:** Problemstellung anhand der Beilage, knapp der nötige Sachverhalt\n– **Hauptteil:** These – Argumente mit Beleg – Schlussfolgerung (oder Frage – Abwägung – Antwort)\n– **Schluss:** **klare Positionierung**, gern pointiert\n– **Sprache:** verdichtet und zugespitzt, rhetorische Fragen, Kurzsätze, Ellipsen; **unpersönlich – meist kein „ich“**; ein knackiger Titel',
    beispiele: [
      ['Freitag frei – ein Modell für alle? Nein. Ein Vorbild? Unbedingt.', 'Zuspitzung mit Ellipsen'],
      ['Wer gute Lehrlinge will, muss mehr bieten als eine Stellenanzeige.', 'unpersönlich statt „ich finde“'],
    ],
    merke: '**Kommentar oder Leserbrief?** Der Leserbrief ist kürzer, persönlicher und reagiert auf einen bestimmten Artikel. Der Kommentar argumentiert komplexer, zugespitzter und unpersönlicher.',
  },
  {
    id: 'meinungsrede',
    titel: 'Meinungsrede',
    text: 'Die **Druckfassung einer Rede**: Du willst ein bestimmtes **Publikum überzeugen**. Eine Rede wird gehört, nicht gelesen – also: Publikum ansprechen, Aufmerksamkeit lenken, anschaulich sein.\n\n– **Einstieg:** Anrede, dann ein Aufhänger: aktueller Anlass, überraschende Zahl, Zitat, Frage, eigene Rolle\n– **Hauptteil:** Argumente mit Steigerung (das stärkste zuletzt) oder These – Antithese – Synthese; Beispiele und Zahlen aus der Beilage\n– **Schluss:** Zusammenfassung, Ausblick, **Appell**, Dank\n– **Sprache:** direkte Anrede, Wir-Form, rhetorische Fragen, Anapher, Dreierfigur, **einfache Sätze**, bewusste Wiederholungen',
    beispiele: [
      ['Sehr geehrte Eltern, liebe Schüler der 4. Klassen,', 'Anrede passend zum Publikum'],
      ['Vielleicht denken Sie jetzt: Eine Lehre ist eine Sackgasse. Ich stehe heute hier, um Ihnen das Gegenteil zu zeigen.', 'Einwand des Publikums vorwegnehmen'],
      ['Lehre oder Matura? Lehre und Matura!', 'Kernsatz zum Merken'],
    ],
    achtung: ['Im folgenden Text möchte ich erläutern, warum …', 'Heute möchte ich Ihnen zeigen, warum …'],
  },
  {
    id: 'eroerterung',
    titel: 'Erörterung',
    text: 'Eine **schulische** Textsorte: Du setzt dich mit einer **strittigen Frage** auseinander und betrachtest sie **von mehreren Seiten** – anhand der Beilage, deiner eigenen Position und weiterer Perspektiven.\n\n– **Einleitung:** Problemstellung anhand der Beilage, die Streitfrage\n– **Hauptteil:** Argumente dafür und dagegen, einzeln erkennbar und miteinander verknüpft; **Gegenargumente** berücksichtigen\n– **Schluss:** begründete Schlussfolgerung, Einordnung in einen größeren Zusammenhang, eventuell Ausblick – **keine neuen Argumente**\n– **Sprache:** sachlich; Verben der Meinungsäußerung (*einräumen, entgegnen, bezweifeln*), Verknüpfungen (*zwar … aber, folglich, dennoch*)',
    tabelle: {
      titel: 'So baust du ein Argument',
      kopf: ['Baustein', 'Beispiel'],
      zeilen: [
        ['Behauptung (These)', 'Eine Altersgrenze schützt die Gesundheit von Kindern.'],
        ['Begründung', 'Denn die Plattformen sind so gebaut, dass man schwer aufhören kann.'],
        ['Beleg oder Beispiel', 'Eine Jugendpsychiaterin berichtet von mehr Schlafstörungen und Angstzuständen.'],
        ['Rückbezug', 'Deshalb spricht dieser Punkt klar für eine gesetzliche Regel.'],
      ],
    },
  },
  {
    id: 'textanalyse',
    titel: 'Textanalyse',
    text: 'Du untersuchst einen **Sachtext** (Kommentar, Rede, Bericht …): **Wie** ist er gemacht und **was will er erreichen**? Du arbeitest genau mit **Zitaten** – aber du **interpretierst nicht** und gibst **keine eigene Meinung zum Thema** ab.\n\n– **Einleitung (knapp):** Textsorte, Titel, Autor, Medium, Datum, Thema\n– **Hauptteil:** Aufbau und Argumentationsstruktur, sprachliche und rhetorische Mittel, Leserlenkung, Absicht\n– **Schluss:** Ergebnis der Analyse; ggf. belegte Einschätzung, ob der Text seine Funktion erfüllt\n– **Sprache:** sachlich, Fachbegriffe, Präsens',
    merke: '**Analyse-Dreischritt:** Mittel benennen → zitieren (mit Absatzangabe) → Wirkung erklären. *Mit der rhetorischen Frage „Zu mehr?“ (Abs. 1) fordert der Autor die Leser zum Widerspruch heraus.*',
    achtung: ['Der Text ist sehr gut geschrieben und ich stimme dem Autor zu.', 'Durch die Anapher „Ist das …“ (Abs. 4) verstärkt der Autor den Eindruck, dass …'],
  },
  {
    id: 'stilmittel',
    titel: 'Rhetorische Mittel erkennen',
    text: 'Für Textanalyse und Textinterpretation brauchst du die wichtigsten Fachbegriffe – und für Kommentar und Meinungsrede setzt du sie selbst ein.',
    tabelle: {
      kopf: ['Stilmittel', 'Beispiel', 'typische Wirkung'],
      zeilen: [
        ['rhetorische Frage', '*Wer will das schon?*', 'bezieht Leser ein, Antwort scheint selbstverständlich'],
        ['Anapher', '*Ist das klug? Ist das gerecht?*', 'Wiederholung am Satzanfang betont, wirkt eindringlich'],
        ['Metapher', '*Die Lehre im Keller der Bildung*', 'bildhaft, macht Abstraktes anschaulich'],
        ['Vergleich', '*stark wie ein Bär*', 'veranschaulicht mit „wie“'],
        ['Personifikation', '*Die Maschine wartet geduldig.*', 'Dinge wirken lebendig'],
        ['Antithese', '*klein im Gehalt, groß in der Verantwortung*', 'Gegensatz schärft den Blick'],
        ['Klimax', '*lernen, üben, können*', 'Steigerung, wirkt mitreißend'],
        ['Ellipse', '*Ein Verbot? Keine Lösung.*', 'unvollständiger Satz, wirkt knapp und pointiert'],
        ['Alliteration', '*Werkstätten statt Warteschleifen*', 'gleicher Anlaut, einprägsam'],
        ['Hyperbel', '*tausendmal gesagt*', 'Übertreibung, verstärkt'],
        ['Ironie', '*Na super, wieder ein Verbot.*', 'meint das Gegenteil, wirkt kritisch-spöttisch'],
        ['Parataxe', '*Er nickte. Er ging. Er schwieg.*', 'kurze Hauptsätze, wirken knapp, oft angespannt'],
      ],
    },
  },
  {
    id: 'textinterpretation',
    titel: 'Textinterpretation',
    text: 'Du **deutest einen literarischen Text** (Kurzgeschichte, Gedicht, Romanauszug) auf Grundlage einer **Analyse**. Ziel: zeigen, wie Form, Sprache und Inhalt zusammenwirken und was der Text bedeutet. Eines der drei Themenpakete der Matura enthält **immer** eine Textinterpretation.\n\n– **Einleitung:** Textsorte, Titel, Autor, Entstehungsjahr, Thema – und eine **Interpretationshypothese** (deine Deutung in einem Satz)\n– **Hauptteil:** knappe Inhaltswiedergabe (Präsens!), Analyse (Erzählperspektive, Zeitgestaltung, Sprache, Aufbau; beim Gedicht: Strophen, Reim, Metrum, Bilder), Deutung mit Textbelegen, **Symbole** erklären\n– **Schluss:** Ergebnisse knapp zusammenfassen',
    tabelle: {
      kopf: ['Fachbegriff', 'Bedeutung'],
      zeilen: [
        ['Ich-Erzähler', 'eine Figur erzählt selbst: *ich*'],
        ['personaler Erzähler', 'Er-/Sie-Form, aber ganz nah an einer Figur – man erfährt nur, was sie wahrnimmt und denkt'],
        ['auktorialer Erzähler', 'allwissend, kommentiert, kennt die Gedanken aller Figuren'],
        ['Rückblende', 'Ereignisse aus der Vergangenheit werden eingeschoben'],
        ['Zeitdehnung / Zeitraffung', 'Erzählzeit länger bzw. kürzer als die erzählte Zeit'],
        ['Symbol', 'ein Gegenstand steht für etwas Abstraktes (Koffer → Erbe, Verbindung)'],
        ['offenes Ende', 'der Leser muss selbst weiterdenken – typisch für Kurzgeschichten'],
      ],
    },
    achtung: ['Ich glaube, der Vater ist traurig, weil er alt ist.', 'Dass der Vater „eine Hand am Fensterrahmen“ hat, deutet darauf hin, dass er den Abschied bewusst miterleben will.'],
  },
  {
    id: 'zitieren',
    titel: 'Zitieren und Basisinformationen',
    text: '– **Basisinformationen** gehören in die Einleitung jeder textbezogenen Textsorte: **Textsorte, Titel, Autor, Medium, Datum** (bei Literatur: Entstehungs- oder Erscheinungsjahr).\n– **Titel** stehen in Anführungszeichen: *der Kommentar „Hände, die denken“*.\n– **Wörtliche Zitate** stehen in Anführungszeichen und werden genau übernommen; Auslassungen markierst du mit **[…]**; die Stelle gibst du mit Absatz oder Zeile an: *(Abs. 2)*, *(Z. 14)*.\n– **Zitate einbauen:** Sie müssen grammatisch in deinen Satz passen: *Der Autor bezeichnet das Bild als „nicht nur ungerecht“ (Abs. 2).*\n– In der **Zusammenfassung** zitierst du nur ausnahmsweise; sonst indirekte Rede im Konjunktiv I.',
    merke: 'Lange Zitate kosten Wörter und zeigen nicht, dass du den Text verstanden hast. Lieber **kurz zitieren** und **gründlich erklären**.',
  },
  {
    id: 'planung',
    titel: 'Planen, schreiben, überarbeiten',
    text: 'Für einen Text hast du bei der Matura etwa **150 Minuten**. Eine gute Einteilung:',
    tabelle: {
      kopf: ['Schritt', 'Zeit', 'Was du tust'],
      zeilen: [
        ['1. Aufgabe lesen', '5 min', 'Textsorte, Situation, Arbeitsaufträge und Wortanzahl markieren'],
        ['2. Beilage lesen', '20 min', 'zweimal lesen, Wichtiges unterstreichen, Randnotizen zu jedem Arbeitsauftrag'],
        ['3. Schreibplan', '15 min', 'Stichwortgliederung: Einleitung – je Auftrag ein Teil – Schluss'],
        ['4. Schreiben', '80–90 min', 'nach Plan schreiben, Absätze setzen, Wörter grob mitzählen'],
        ['5. Überarbeiten', '20 min', 'Arbeitsaufträge abhaken, Wörterbuch, Kommas, das/dass, Zeiten'],
      ],
    },
    merke: '**Wörter zählen per Hand:** Zähl die Wörter in drei vollen Zeilen, nimm den Durchschnitt und multipliziere mit der Zeilenanzahl.',
  },
  {
    id: 'checkliste',
    titel: 'Checkliste: Textsorte getroffen?',
    text: '– Habe ich die verlangte **Textsorte** geschrieben – mit ihren typischen Bausteinen?\n– Passt mein Text zur **Situation** (Leser, Medium, Rolle)? Oder habe ich – bei Erörterung, Analyse, Interpretation – richtigerweise keinen Kontext erfunden?\n– Stehen die **Basisinformationen** zur Beilage in der Einleitung?\n– Habe ich **jeden Arbeitsauftrag** erfüllt und das Operator-Verb beachtet?\n– Eigene Meinung nur dort, wo sie erlaubt ist (nicht in Zusammenfassung und Textanalyse)?\n– Leserbrief: Anrede und Schlussformel? Rede: Anrede, Appell, Dank? Kommentar: Titel, klare Position?\n– Liegt die **Wortanzahl** im vorgegebenen Bereich?',
  },
];

// ---------- Training ----------

const regelVon: Record<string, string> = {
  Zusammenfassung: 'zusammenfassung', Leserbrief: 'leserbrief', Kommentar: 'kommentar', Meinungsrede: 'meinungsrede',
  Erörterung: 'eroerterung', Textanalyse: 'textanalyse', Textinterpretation: 'textinterpretation',
};

/** „Aus welcher Textsorte stammt dieser Satz?“ – richtige Textsorte + drei andere. */
const woher = (id: string, satz: string, richtig: string, andere: string[], erklaerung: string): AufgabeMC => ({
  id, typ: 'mc', regel: regelVon[richtig],
  frage: 'Aus welcher Textsorte stammt dieser Satz am ehesten?',
  angabe: `*${satz}*`,
  optionen: [richtig, ...andere],
  loesung: 0,
  erklaerung,
});

const stil = (id: string, beispiel: string, richtig: string, andere: string[], erklaerung?: string): AufgabeMC => ({
  id, typ: 'mc', regel: 'stilmittel',
  frage: 'Welches Stilmittel liegt vor?',
  angabe: `*${beispiel}*`,
  optionen: [richtig, ...andere],
  loesung: 0,
  erklaerung,
});

const l = (id: string, text: string, regel: string, erklaerung?: string): AufgabeLuecke => ({
  id, typ: 'luecke', frage: 'Wähle die richtige Ergänzung.', text, regel, erklaerung,
});

const training: Aufgabe[] = [
  woher('t01', 'Sehr geehrte Redaktion, Ihr Bericht vom 3. März über die Lehrlingsentschädigung hat mich als Lehrling sehr beschäftigt.', 'Leserbrief', ['Kommentar', 'Erörterung', 'Zusammenfassung'], 'Anrede an die Redaktion und Bezug auf einen veröffentlichten Bericht.'),
  woher('t02', 'Liebe Mitschüler, stellt euch vor, morgen gäbe es in ganz Österreich keinen einzigen Installateur mehr.', 'Meinungsrede', ['Leserbrief', 'Kommentar', 'Erörterung'], 'Anrede eines Publikums und ein anschaulicher Aufhänger.'),
  woher('t03', 'Im Bericht „Wenn die Maschine mitdenkt“ beschreibt Sabine Kreuzer, wie ein Betrieb künstliche Intelligenz in der Ausbildung einsetzt.', 'Zusammenfassung', ['Textanalyse', 'Kommentar', 'Leserbrief'], 'Basisinformationen und neutrale Wiedergabe des Inhalts.'),
  woher('t04', 'Durch die Anapher „Ist das klug? Ist das gerecht?“ (Abs. 4) verstärkt der Autor den Eindruck, dass …', 'Textanalyse', ['Textinterpretation', 'Erörterung', 'Zusammenfassung'], 'Stilmittel benennen, zitieren, Wirkung erklären – bei einem Sachtext.'),
  woher('t05', 'Der Koffer kann als Symbol für die unausgesprochene Zuneigung des Vaters verstanden werden.', 'Textinterpretation', ['Textanalyse', 'Zusammenfassung', 'Erörterung'], 'Deutung eines Symbols in einem literarischen Text.'),
  woher('t06', 'Freitag frei? Klingt verlockend. Für die meisten kleinen Betriebe bleibt es trotzdem ein Traum.', 'Kommentar', ['Zusammenfassung', 'Textanalyse', 'Erörterung'], 'Zugespitzt, mit Ellipsen und klarer Position – typisch Kommentar.'),
  woher('t07', 'Für eine Altersgrenze spricht zunächst, dass Kinder besser geschützt würden. Dagegen lässt sich jedoch einwenden, dass …', 'Erörterung', ['Zusammenfassung', 'Meinungsrede', 'Leserbrief'], 'Pro und Kontra werden sachlich abgewogen.'),
  woher('t08', 'Ich appelliere daher an alle Betriebe, ihren Lehrlingen mehr zuzutrauen. Mit freundlichen Grüßen, Lukas Maier', 'Leserbrief', ['Meinungsrede', 'Kommentar', 'Erörterung'], 'Appell und Schlussformel mit Name.'),
  woher('t09', 'Erzählt wird aus der Sicht des Lehrlings Jonas; der Leser erfährt nur, was er wahrnimmt und denkt.', 'Textinterpretation', ['Textanalyse', 'Zusammenfassung', 'Kommentar'], 'Analyse der Erzählperspektive eines literarischen Textes.'),
  woher('t10', 'Der Ausbildungsleiter betont, die Lehrlinge sähen ihre Fehler nun sofort.', 'Zusammenfassung', ['Kommentar', 'Meinungsrede', 'Textinterpretation'], 'Neutrale Redewiedergabe im Konjunktiv.'),
  woher('t11', 'Ich danke Ihnen für Ihre Aufmerksamkeit und wünsche euch allen eine gute Entscheidung!', 'Meinungsrede', ['Leserbrief', 'Kommentar', 'Erörterung'], 'Dank an das Publikum am Ende einer Rede.'),
  woher('t12', 'Der Text gliedert sich in acht Absätze: Auf eine provokante Einleitung folgen drei Argumente, ein Einwand und ein Appell.', 'Textanalyse', ['Zusammenfassung', 'Erörterung', 'Textinterpretation'], 'Beschreibung des Aufbaus eines Sachtextes.'),
  woher('t13', 'Wägt man die Argumente ab, zeigt sich, dass eine Altersgrenze allein das Problem nicht löst.', 'Erörterung', ['Zusammenfassung', 'Leserbrief', 'Textanalyse'], 'Abwägende Schlussfolgerung.'),
  woher('t14', 'Wer gute Lehrlinge will, muss sie auch wollen – und zwar nicht nur in Stellenanzeigen.', 'Kommentar', ['Zusammenfassung', 'Textanalyse', 'Textinterpretation'], 'Pointierte, unpersönliche Stellungnahme.'),
  woher('t15', 'Sie, liebe Eltern, entscheiden mit – und genau deshalb spreche ich heute zu Ihnen.', 'Meinungsrede', ['Leserbrief', 'Erörterung', 'Kommentar'], 'Direkte Anrede des anwesenden Publikums.'),
  woher('t16', 'Die Wiederholung des Wortes „still“ unterstreicht die Sprachlosigkeit zwischen Vater und Sohn.', 'Textinterpretation', ['Textanalyse', 'Zusammenfassung', 'Kommentar'], 'Sprache eines literarischen Textes wird gedeutet.'),
  woher('t17', 'Herr Lindner, Ihr Vergleich mit der Gurtpflicht hinkt gewaltig.', 'Leserbrief', ['Zusammenfassung', 'Textanalyse', 'Erörterung'], 'Direkte Adressierung des Verfassers eines Artikels.'),
  woher('t18', 'Laut dem Bericht bleiben in vielen Regionen Lehrstellen unbesetzt, während Betriebe dringend Nachwuchs suchen.', 'Zusammenfassung', ['Kommentar', 'Meinungsrede', 'Leserbrief'], 'Sachliche Wiedergabe ohne Wertung.'),

  stil('s01', 'Ist das klug? Ist das gerecht? Ist das zukunftsfähig?', 'Anapher', ['Alliteration', 'Personifikation', 'Hyperbel'], 'Gleicher Satzanfang wird wiederholt (zugleich rhetorische Fragen).'),
  stil('s02', 'Zu mehr? Als zu einem Beruf, ohne den kein Zug fährt?', 'rhetorische Frage', ['Metapher', 'Alliteration', 'Klimax'], 'Eine Frage, auf die keine Antwort erwartet wird.'),
  stil('s03', 'Irgendwo im Keller, zwischen Öl und Spänen, vermuten wir die Lehre.', 'Metapher', ['Vergleich', 'Anapher', 'Ironie'], 'Bildung als Haus mit Stockwerken – ein Bild ohne „wie“.'),
  stil('s04', 'Die Maschine wartet geduldig auf ihren nächsten Einsatz.', 'Personifikation', ['Metapher', 'Hyperbel', 'Antithese'], 'Eine Maschine bekommt menschliche Eigenschaften.'),
  stil('s05', 'Wir brauchen Werkstätten statt Warteschleifen.', 'Alliteration', ['Anapher', 'Ellipse', 'Ironie'], 'Gleicher Anlaut W.'),
  stil('s06', 'Klein im Gehalt, groß in der Verantwortung.', 'Antithese', ['Klimax', 'Alliteration', 'Vergleich'], 'Gegensatzpaar klein – groß.'),
  stil('s07', 'Erst lernen, dann üben, schließlich können.', 'Klimax', ['Antithese', 'Ironie', 'Personifikation'], 'Steigerung in drei Stufen.'),
  stil('s08', 'Ein Handy an der Drehbank ist wie ein Stein im Getriebe.', 'Vergleich', ['Metapher', 'Personifikation', 'Hyperbel'], 'Bild mit „wie“.'),
  stil('s09', 'Na super, schon wieder ein neues Verbot.', 'Ironie', ['Hyperbel', 'Ellipse', 'Anapher'], 'Gemeint ist das Gegenteil von „super“.'),
  stil('s10', 'Das habe ich dir schon tausendmal erklärt.', 'Hyperbel', ['Ironie', 'Klimax', 'Alliteration'], 'Übertreibung.'),
  stil('s11', 'Ein Verbot? Keine Lösung.', 'Ellipse', ['Antithese', 'Alliteration', 'Klimax'], 'Unvollständige Sätze, knapp und pointiert.'),
  stil('s12', 'Er nickte. Er nahm die Jacke. Er ging.', 'Parataxe', ['Klimax', 'Antithese', 'Ironie'], 'Aneinanderreihung kurzer Hauptsätze (hier zugleich Anapher).'),

  l('l01', 'Eine Zusammenfassung enthält [nie|manchmal|immer] eine eigene Bewertung.', 'zusammenfassung'),
  l('l02', 'Ein Leserbrief umfasst bei der Matura [270–330|540–660|405–495] Wörter.', 'ueberblick'),
  l('l03', 'Eine Textinterpretation umfasst [540–660|270–330] Wörter.', 'ueberblick'),
  l('l04', 'Bei der Erörterung gibt es [keinen|immer einen] von der Prüfung abweichenden Kontext.', 'ueberblick'),
  l('l05', 'Im Kommentar vermeidet man in der Regel das Wort [„ich“|„man“|„wir“].', 'kommentar'),
  l('l06', 'Die Textanalyse [interpretiert nicht|interpretiert ausführlich] und verzichtet auf persönliche Geschmacksurteile.', 'textanalyse'),
  l('l07', 'Eine Meinungsrede richtet sich an ein [Publikum|Medium|Gericht].', 'meinungsrede'),
  l('l08', 'Einen Briefkopf braucht der Leserbrief bei der Matura [nicht|unbedingt].', 'leserbrief'),
  l('l09', 'In der Zusammenfassung gibst du Aussagen von Personen meist im [Konjunktiv I|Futur II] wieder.', 'zusammenfassung'),
  l('l10', 'Eines der drei Themenpakete enthält immer eine [Textinterpretation|Erörterung|Meinungsrede].', 'textinterpretation'),
  l('l11', 'Der Schluss einer Erörterung bringt [keine neuen Argumente|die stärksten neuen Argumente].', 'eroerterung'),
  l('l12', 'Die Handlung einer Kurzgeschichte gibst du im [Präsens|Präteritum] wieder.', 'textinterpretation'),
  l('l13', 'Der Operator „erörtern“ verlangt, Argumente [abzuwägen|nur wiederzugeben].', 'aufgabe-lesen'),
  l('l14', 'Der Operator „zusammenfassen“ verlangt eine Wiedergabe [ohne eigene Wertung|mit eigener Wertung].', 'aufgabe-lesen'),
  l('l15', 'Bei der Textanalyse folgt auf das benannte Stilmittel immer [ein Zitat und die Wirkung|deine Meinung zum Thema].', 'textanalyse'),
];

// ---------- Übungen ----------

const uebungen: Aufgabe[] = [
  {
    id: 'tu01', typ: 'zuordnen', regel: 'ueberblick',
    frage: 'Ordne jeder Textsorte ihr Ziel zu.',
    paare: [
      ['Zusammenfassung', 'Inhalt verkürzt und neutral wiedergeben'],
      ['Leserbrief', 'auf einen Zeitungsartikel reagieren'],
      ['Meinungsrede', 'ein anwesendes Publikum überzeugen'],
      ['Erörterung', 'eine strittige Frage von mehreren Seiten abwägen'],
      ['Textanalyse', 'Aufbau und Sprache eines Sachtextes untersuchen'],
      ['Textinterpretation', 'einen literarischen Text deuten'],
    ],
  },
  {
    id: 'tu02', typ: 'kategorien', regel: 'ueberblick',
    frage: 'Ist deine eigene Meinung zum Thema gefragt?',
    kategorien: ['ja', 'nein'],
    elemente: [['Leserbrief', 0], ['Kommentar', 0], ['Meinungsrede', 0], ['Erörterung', 0], ['Zusammenfassung', 1], ['Textanalyse', 1]],
  },
  {
    id: 'tu03', typ: 'kategorien', regel: 'ueberblick',
    frage: 'Gibt die Aufgabe einen situativen Kontext vor (Rolle, Medium, Publikum)?',
    kategorien: ['Kontext erforderlich', 'kein abweichender Kontext'],
    elemente: [['Zusammenfassung', 0], ['Leserbrief', 0], ['Kommentar', 0], ['Meinungsrede', 0], ['Erörterung', 1], ['Textanalyse', 1], ['Textinterpretation', 1]],
  },
  {
    id: 'tu04', typ: 'reihenfolge', regel: 'leserbrief',
    frage: 'Bring die Teile eines Leserbriefs in die richtige Reihenfolge.',
    elemente: ['Anrede', 'Anlass und Bezug zum Artikel', 'eigene Position mit Begründung', 'Appell oder Fazit', 'Schlussformel mit Name'],
  },
  {
    id: 'tu05', typ: 'reihenfolge', regel: 'eroerterung',
    frage: 'Bring die Bausteine eines Arguments in die richtige Reihenfolge.',
    elemente: ['Behauptung: Lehrlinge brauchen mehr Freizeit.', 'Begründung: Wer erholt ist, lernt und arbeitet konzentrierter.', 'Beispiel: Im Bericht sind die Krankenstände deutlich zurückgegangen.', 'Rückbezug: Das spricht für die Vier-Tage-Woche.'],
  },
  {
    id: 'tu06', typ: 'mehrfach', regel: 'zitieren',
    frage: 'Was gehört in die Einleitung einer Zusammenfassung? (Mehrere richtig)',
    optionen: ['Titel des Textes', 'Autor', 'Medium und Datum', 'Thema', 'deine Meinung zum Thema', 'ein langes Zitat aus dem Schluss'],
    loesungen: [0, 1, 2, 3],
  },
  {
    id: 'tu07', typ: 'mc', regel: 'meinungsrede',
    frage: 'Welche Textsorte braucht eine Anrede des Publikums, einen Appell und einen Dank am Schluss?',
    optionen: ['Meinungsrede', 'Erörterung', 'Textanalyse', 'Zusammenfassung'], loesung: 0,
  },
  {
    id: 'tu08', typ: 'mc', regel: 'kommentar',
    frage: 'Welcher Satz passt am besten in einen **Kommentar**?',
    optionen: [
      'Ein Modell für alle Betriebe? Sicher nicht. Ein Signal an die ganze Branche? Unbedingt.',
      'Ich finde, dass die Vier-Tage-Woche irgendwie gut und irgendwie schlecht ist.',
      'Martin Pichler berichtet, der Betrieb habe die Vier-Tage-Woche eingeführt.',
      'Sehr geehrte Redaktion, mit Interesse habe ich Ihren Bericht gelesen.',
    ],
    loesung: 0,
    erklaerung: 'Klare Position, pointiert und unpersönlich. Satz 2 hat keine klare Position, Satz 3 ist eine Zusammenfassung, Satz 4 ein Leserbrief.',
  },
  {
    id: 'tu09', typ: 'mc', regel: 'textinterpretation',
    frage: 'Welcher Satz ist eine gute **Interpretationshypothese** zur Kurzgeschichte „Der Koffer“?',
    optionen: [
      'Die Kurzgeschichte zeigt, dass Vater und Sohn ihre Zuneigung nicht in Worten, sondern über das gemeinsame Handwerk ausdrücken.',
      'Die Kurzgeschichte handelt von einem Jungen, der zur Prüfung fährt.',
      'Mir hat die Geschichte gut gefallen, weil sie spannend ist.',
      'Die Kurzgeschichte hat einen personalen Erzähler.',
    ],
    loesung: 0,
    erklaerung: 'Eine Hypothese ist eine Deutung, die du im Hauptteil belegst – nicht bloß Inhalt (2), Geschmack (3) oder ein Analyseergebnis (4).',
  },
  {
    id: 'tu10', typ: 'kategorien', regel: 'schreibhandlungen',
    frage: 'Welche Schreibhandlung liegt vor?',
    kategorien: ['Deskription', 'Narration', 'Argumentation'],
    elemente: [
      ['Der Betrieb hat zwölf Lehrlinge und eine eigene Lehrwerkstatt.', 0],
      ['Im März führte der Betrieb die Vier-Tage-Woche ein, im Sommer folgte die erste Bilanz.', 1],
      ['Dafür spricht, dass erholte Lehrlinge konzentrierter arbeiten.', 2],
      ['Die Halle ist hell, die Maschinen sind neu.', 0],
      ['Zuerst las Jonas den Zettel, dann steckte er ihn ein.', 1],
      ['Dagegen lässt sich einwenden, dass kleine Betriebe nicht zusperren können.', 2],
    ],
  },
  {
    id: 'tu11', typ: 'mc', regel: 'textinterpretation',
    frage: 'Welche Erzählperspektive liegt vor? *Jonas stand lange so da, den Zettel in der Hand. Er wollte etwas sagen. Er wusste nicht, was.*',
    optionen: ['personaler Erzähler', 'Ich-Erzähler', 'auktorialer Erzähler'], loesung: 0, fest: true,
    erklaerung: 'Er-Form, aber ganz nah an Jonas: Wir erfahren seine Gedanken, nicht die des Vaters.',
  },
  {
    id: 'tu12', typ: 'kategorien', regel: 'aufgabe-lesen',
    frage: 'Verlangt der Operator eine eigene Wertung?',
    kategorien: ['ohne eigene Wertung', 'mit eigener Wertung'],
    elemente: [['zusammenfassen', 0], ['wiedergeben', 0], ['analysieren', 0], ['darstellen', 0], ['beurteilen', 1], ['Stellung nehmen', 1], ['erörtern', 1], ['bewerten', 1]],
  },
  {
    id: 'tu13', typ: 'zuordnen', regel: 'stilmittel',
    frage: 'Ordne jedem Stilmittel ein Beispiel zu.',
    paare: [
      ['Anapher', 'Wir wollen lernen. Wir wollen arbeiten.'],
      ['Metapher', 'das Abstellgleis der Bildung'],
      ['rhetorische Frage', 'Wer würde da widersprechen?'],
      ['Antithese', 'heute Werkbank, morgen Hörsaal'],
      ['Ironie', 'Toll, wieder Überstunden.'],
    ],
  },
  {
    id: 'tu14', typ: 'mc', regel: 'textanalyse',
    frage: 'Welcher Satz passt in eine **Textanalyse**?',
    optionen: [
      'Mit der Metapher der „Stockwerke“ (Abs. 2) veranschaulicht der Autor eine Rangordnung, die er anschließend als „falsch“ zurückweist.',
      'Der Autor hat völlig recht, die Lehre wird wirklich unterschätzt.',
      'Der Text ist spannend und gut zu lesen.',
      'Wahrscheinlich hatte der Autor selbst schlechte Erfahrungen in der Schule.',
    ],
    loesung: 0,
    erklaerung: 'Mittel benennen, zitieren, Wirkung erklären. Keine eigene Meinung zum Thema, kein Geschmacksurteil, keine Spekulation.',
  },
  {
    id: 'tu15', typ: 'mc', regel: 'meinungsrede',
    frage: 'Welcher Einstieg passt am besten zu einer **Meinungsrede** vor Eltern und Schülern?',
    optionen: [
      'Sehr geehrte Eltern, liebe Schüler! Sechs von zehn Eltern raten ihrem Kind von einer Lehre ab. Heute möchte ich Ihnen zeigen, warum ich froh bin, dass meine Eltern das nicht getan haben.',
      'In diesem Text werden die Vor- und Nachteile der Lehre erörtert.',
      'Im Artikel „Die Lehre hat ein Imageproblem“ berichtet Katharina Steiner über eine Umfrage.',
      'Sehr geehrte Redaktion, Ihr Artikel hat mich zum Nachdenken gebracht.',
    ],
    loesung: 0,
  },
  {
    id: 'tu16', typ: 'mc', regel: 'ueberblick',
    frage: 'Wie viele Wörter umfasst eine **Zusammenfassung** bei der Matura?',
    optionen: ['270–330', '405–495', '540–660', '800–900'], loesung: 0, fest: true,
  },
  {
    id: 'tu17', typ: 'mehrfach', regel: 'textinterpretation',
    frage: 'Welche Merkmale sind typisch für eine **Kurzgeschichte**? (Mehrere richtig)',
    optionen: ['unvermittelter Anfang', 'offenes Ende', 'Alltagssituation', 'wenige Figuren', 'Reimschema', 'viele Nebenhandlungen'],
    loesungen: [0, 1, 2, 3],
  },
  {
    id: 'tu18', typ: 'mc', regel: 'eroerterung',
    frage: 'Was gehört **nicht** in den Schluss einer Erörterung?',
    optionen: ['ein neues, starkes Argument', 'eine begründete Schlussfolgerung', 'eine Einordnung in einen größeren Zusammenhang', 'ein Ausblick'],
    loesung: 0,
    erklaerung: 'Neue Argumente gehören in den Hauptteil. Der Schluss zieht Bilanz.',
  },
  {
    id: 'tu19', typ: 'mc', regel: 'zitieren',
    frage: 'Welches Zitat ist richtig in den Satz eingebaut?',
    optionen: [
      'Der Autor bezeichnet dieses Bild als „nicht nur ungerecht“ (Abs. 2).',
      'Der Autor bezeichnet dieses Bild als Dieses Bild ist nicht nur ungerecht (Abs. 2).',
      'Der Autor bezeichnet dieses Bild als „Dieses Bild ist nicht nur ungerecht. Es ist falsch.“',
      'Der Autor bezeichnet dieses Bild als nicht nur ungerecht, wie er im Text sagt.',
    ],
    loesung: 0,
    erklaerung: 'Kurz, in Anführungszeichen, grammatisch passend und mit Stellenangabe.',
  },
  {
    id: 'tu20', typ: 'reihenfolge', regel: 'planung',
    frage: 'Bring die Arbeitsschritte bei der Matura in die richtige Reihenfolge.',
    elemente: ['Aufgabe lesen und Arbeitsaufträge markieren', 'Textbeilage zweimal lesen und Notizen machen', 'Stichwortgliederung erstellen', 'Text schreiben', 'überarbeiten: Arbeitsaufträge, Wörterbuch, Kommas'],
  },
];

// ---------- Textkorrektur: Verstöße gegen die Textsorte ----------

const korrektur: Kapitel['korrektur'] = [
  {
    id: 'tf01', typ: 'fehler', regel: 'zusammenfassung',
    frage: 'Textkorrektur: Zusammenfassung',
    text: 'Im Bericht „Wenn die Maschine mitdenkt“, der in der Ausgabe 11/2026 der Fachzeitschrift Technik & Beruf erschienen ist, {schrieb|beschreibt|Grundzeit der Zusammenfassung ist das Präsens.} Sabine Kreuzer, wie ein Betrieb künstliche Intelligenz in der Ausbildung einsetzt. {Zum Glück|Seit einem Jahr|Keine Wertung – die Zusammenfassung bleibt neutral.} prüft dort eine Kamera mit KI die Werkstücke der Lehrlinge. Der Ausbildungsleiter {sagt,|erklärt,|Abwechslungsreiche Redeeinleitungen statt immer „sagt“.} die Lehrlinge sähen ihre Fehler nun sofort. Ein Lehrling {sagt,|betont,|Abwechslungsreiche Redeeinleitungen statt immer „sagt“.} er lerne dadurch mehr. Die Lehrlinge sind großteils {begeistert, was ich gut verstehen kann.|begeistert.|Keine eigene Meinung in der Zusammenfassung.} Ältere Fachkräfte befürchten jedoch, dass Grundfertigkeiten verloren gehen. Die Bildungsforscherin Martina Leitgeb meint, die KI werde Fachkräfte nicht ersetzen{. Da hat sie recht.|.|Keine Stellungnahme: Die Zusammenfassung bewertet nie.}',
  },
  {
    id: 'tf02', typ: 'fehler', regel: 'leserbrief',
    frage: 'Textkorrektur: Leserbrief',
    text: '{Hallo|Sehr geehrte|Anrede im Leserbrief: förmlich, z. B. „Sehr geehrte Redaktion,“.} Redaktion, mit Interesse habe ich {Ihren Artikel|den Kommentar „Handy aus, Kopf an!“ von Gerhard Lindner|Bezug genau herstellen: Textsorte, Titel, Autor (und Medium, Datum).} in der Landespost vom 9. Dezember gelesen. Als Lehrling im dritten Lehrjahr möchte ich widersprechen. Herr Lindner, Sie {haben keine Ahnung,|übersehen,|Keine Beleidigungen – pointiert ja, beleidigend nein.} wie wichtig das Smartphone in unserer Ausbildung ist. Wir fotografieren damit Messprotokolle und schauen Schaltpläne nach. Ihr Vergleich mit der Gurtpflicht ist {voll daneben.|nicht überzeugend.|Umgangssprache vermeiden.} Statt eines Verbots braucht es klare Regeln, die Betriebe gemeinsam mit den Lehrlingen festlegen. {Liebe Grüße|Mit freundlichen Grüßen|Schlussformel im Leserbrief: „Mit freundlichen Grüßen“.} Jonas Berger, Lehrling bei einem Anlagenbauer',
  },
  {
    id: 'tf03', typ: 'fehler', regel: 'meinungsrede',
    frage: 'Textkorrektur: Meinungsrede',
    text: '{Hallo Leute,|Sehr geehrte Eltern, liebe Schüler,|Anrede passend zum Publikum – hier Eltern und Schüler.} vor vier Jahren bin ich genau dort gesessen, wo ihr heute sitzt. {Im folgenden Aufsatz|Heute|Eine Rede ist kein Aufsatz – sprich dein Publikum direkt an.} möchte ich Ihnen zeigen, warum die Lehre mit Matura ein guter Weg ist. Laut einer Umfrage raten {fast alle|sechs von zehn|Zahlen aus der Beilage genau wiedergeben.} Eltern ihrem Kind eher zur Schule als zur Lehre. Dabei ist die Lehre {voll cool.|eine echte Chance.|Umgangssprache vermeiden – auch in einer Rede.} Mit der Lehre mit Matura steht Ihren Kindern sogar der Weg an die Universität offen. Lehre oder Matura? Lehre und Matura! Schauen Sie sich die Lehre genau an, bevor Sie entscheiden. {Das war’s.|Vielen Dank für Ihre Aufmerksamkeit!|Schluss mit Appell und Dank – nicht einfach abbrechen.}',
  },
  {
    id: 'tf04', typ: 'fehler', regel: 'textanalyse',
    frage: 'Textkorrektur: Textanalyse',
    text: 'Der Kommentar „Hände, die denken“ von Andreas Wimmer, erschienen am 25. November 2026 in der Landespost, beschäftigt sich mit dem Ansehen der Lehre. {Ich finde auch,|Der Autor vertritt die These,|In der Textanalyse keine eigene Meinung zum Thema.} dass das Handwerk unterschätzt wird. Im ersten Absatz verwendet er eine {Metapher|rhetorische Frage|Fachbegriff: „Zu mehr?“ ist eine rhetorische Frage.} („Zu mehr?“), die den Leser zum Widerspruch herausfordert. Das Bild der Stockwerke ist eine {Anapher,|Metapher,|Fachbegriff: ein übertragenes Bild ohne „wie“ ist eine Metapher.} die eine Rangordnung der Bildungswege veranschaulicht. Die Aufzählung „Erstens … Zweitens … Drittens“ {ist schön.|gliedert die Argumentation übersichtlich.|Wirkung sachlich erklären statt Geschmacksurteil.} Mit den Fragen „Ist das klug? Ist das gerecht? Ist das zukunftsfähig?“ setzt der Autor eine {Metapher|Anapher|Gleicher Satzanfang = Anapher.} ein, die eindringlich wirkt. Am Schluss {appellierte|appelliert|Grundzeit der Textanalyse ist das Präsens.} er an Eltern und Schulen.',
  },
];

export const textsorten: Kapitel = {
  id: 'textsorten',
  titel: 'Textsorten',
  kurz: 'Alle 7 Matura-Textsorten: Aufbau, Merkmale, Sprache, Stilmittel',
  abzeichen: { symbol: '📝', name: 'Textsorten-Meister' },
  lernziel: 'Du erkennst, welche Textsorte verlangt ist, liest Arbeitsaufträge richtig, kennst Aufbau und Merkmale aller sieben Matura-Textsorten, benennst rhetorische Mittel und vermeidest typische Verstöße gegen die Textsorte.',
  abschnitte,
  uebungen,
  training: {
    titel: 'Textsorten-Training',
    info: 'Textsorte und Stilmittel erkennen',
    text: 'Aus welcher Textsorte stammt der Satz? Welches Stilmittel steckt drin? Was gilt bei der Matura?',
    pool: training,
  },
  korrektur,
  korrekturHinweis: 'Tippe alle Stellen an, die gegen die Textsorte verstoßen – falsche Anrede oder Schlussformel, eigene Meinung, wo sie nicht hingehört, Umgangssprache, falsche Fachbegriffe, falsche Zeit.',
  schreibaufgabe: 'kommentar-viertagewoche',
  schreibHinweis: 'Hier übst du den **Kommentar**. Alle sieben Textsorten – auch Meinungsrede, Erörterung, Textanalyse und Textinterpretation – findest du mit eigener Textbeilage in der **Schreibwerkstatt**.',
  testMinuten: 12,
  test: () => mischen([
    ...auswahl(training, 6),
    ...auswahl(uebungen, 6),
    ...auswahl(korrektur, 1),
  ]),
};
