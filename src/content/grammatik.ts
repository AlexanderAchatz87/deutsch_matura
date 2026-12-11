import type { Aufgabe, AufgabeLuecke, Kapitel } from '../types';
import { auswahl, mischen } from '../lib/zufall';

// Grundlage: Unterlage „Die deutschen Zeiten (Tempora)“ (A. Achatz) und Standardgrammatik.

const abschnitte: Kapitel['abschnitte'] = [
  {
    id: 'zeiten',
    titel: 'Die 6 Zeiten auf einen Blick',
    text: 'Zeitformen zählen bei der Matura zur **Sprachrichtigkeit**. Jede Textsorte hat eine **Grundzeit**, und Vor- und Nachzeitigkeit müssen stimmen. Einfache Formen bestehen aus einem Verb (Präsens, Präteritum), zusammengesetzte brauchen ein Hilfsverb: **haben, sein, werden**.',
    tabelle: {
      kopf: ['Tempus', 'Bildung', 'Beispiel', 'Hauptfunktion'],
      zeilen: [
        ['Präsens', 'Stamm + Personalendung', 'sie schreibt', 'Gegenwart, Allgemeingültiges'],
        ['Präteritum', 'Stamm + -te oder Ablaut', 'sie schrieb', 'Erzählen, Berichten'],
        ['Perfekt', 'haben/sein (Präsens) + Partizip II', 'sie hat geschrieben', 'Abgeschlossenes mit Gegenwartsbezug'],
        ['Plusquamperfekt', 'haben/sein (Präteritum) + Partizip II', 'sie hatte geschrieben', 'Vorvergangenheit'],
        ['Futur I', 'werden (Präsens) + Infinitiv', 'sie wird schreiben', 'Zukunft, Vermutung'],
        ['Futur II', 'werden + Partizip II + haben/sein', 'sie wird geschrieben haben', 'in der Zukunft abgeschlossen'],
      ],
    },
    merke: 'Hilfsverb **sein** bei Bewegung und Zustandsänderung (gehen, einschlafen) sowie bei sein, bleiben, werden. In Österreich auch bei **sitzen, stehen, liegen**: *Ich bin gesessen* ist hier Standard.',
  },
  {
    id: 'praesens',
    titel: 'Präsens – die Grundzeit',
    text: '**Bildung:** Stamm + -e, -st, -t, -en, -t, -en. Bei Stammauslaut -d/-t wird ein -e- eingeschoben (du arbeitest). Viele starke Verben wechseln in der 2. und 3. Person den Vokal: **e → i/ie, a → ä**.\n\n**Gebrauch:** Gegenwart, Allgemeingültiges, Zukunft mit Zeitangabe (*Nächste Woche beginnt die Matura*), Inhalte von Texten – auch von Romanen.',
    tabelle: {
      kopf: ['Infinitiv', 'du', 'er/sie/es', 'Befehlsform'],
      zeilen: [
        ['lesen', 'liest', 'liest', 'lies!'],
        ['geben', 'gibst', 'gibt', 'gib!'],
        ['nehmen', 'nimmst', 'nimmt', 'nimm!'],
        ['helfen', 'hilfst', 'hilft', 'hilf!'],
        ['sehen', 'siehst', 'sieht', 'sieh!'],
        ['fahren', 'fährst', 'fährt', 'fahr!'],
        ['halten', 'hältst', 'hält', 'halt!'],
      ],
    },
    achtung: ['Er lest den Text.', 'Er liest den Text.'],
    merke: 'Zusammenfassung, Textanalyse, Textinterpretation, Erörterung, Kommentar, Leserbrief: **Grundzeit Präsens**. Auch was in einem Text passiert, gibst du im Präsens wieder: *Der Autor kritisiert …*',
  },
  {
    id: 'vergangenheit',
    titel: 'Präteritum und Perfekt',
    text: '**Präteritum:** schwache Verben mit -te (lernte), starke Verben mit Ablaut (ging, las, half), gemischte Verben mit Ablaut **und** -te (brachte, dachte, wusste, kannte, nannte). Schriftsprache für Erzählen und Berichten.\n\n**Perfekt:** haben/sein + Partizip II (gelernt, geschrieben; ohne ge- bei besucht, verstanden, studiert). Abgeschlossenes mit Gegenwartsbezug – und Vorzeitigkeit in Präsens-Texten.\n\n**Modalverben** mit Infinitiv bilden das Perfekt mit dem Infinitiv: *Ich habe gehen **müssen*** – nicht „gemusst“.',
    beispiele: [
      ['Wir gingen zur Halle und brachten die Teile mit.', 'starkes und gemischtes Verb'],
      ['Ich bin zur Berufsschule gefahren.', 'Bewegung → sein'],
      ['Die Autorin hat das Problem klar benannt.', 'Perfekt in einem Präsens-Text'],
      ['Wir haben früher zurückfahren müssen.', 'Modalverb: Ersatzinfinitiv'],
    ],
    achtung: ['Ich habe gegangen. – Er gehte. – Er hat es gebringt.', 'Ich bin gegangen. – Er ging. – Er hat es gebracht.'],
    merke: '**wurde** ist Präteritum (*Die Anlage wurde repariert*), **würde** ist Konjunktiv II (*Ich würde das anders machen*). Nicht verwechseln!',
  },
  {
    id: 'vorzeitigkeit',
    titel: 'Plusquamperfekt und „nachdem“',
    text: 'Das Plusquamperfekt (hatte/war + Partizip II) drückt aus, dass etwas **vor** einem anderen vergangenen Ereignis geschah. Signalwörter: **nachdem**, sobald, zuvor, bereits, schon.\n\nNach **nachdem** steht immer eine Zeit „eine Stufe früher“:',
    tabelle: {
      kopf: ['Hauptsatz', 'nachdem-Satz', 'Beispiel'],
      zeilen: [
        ['Präsens', 'Perfekt', 'Nachdem sie gelesen **hat**, schreibt sie.'],
        ['Präteritum', 'Plusquamperfekt', 'Nachdem sie gelesen **hatte**, schrieb sie.'],
      ],
    },
    achtung: ['Nachdem er kam, gingen wir.', 'Nachdem er gekommen war, gingen wir.'],
  },
  {
    id: 'futur',
    titel: 'Futur I und Futur II',
    text: '**Futur I** (werden + Infinitiv): Prognose, Plan, Versprechen, Vermutung. Oft reicht Präsens + Zeitangabe: *Morgen fahre ich nach Linz.*\n\n**Futur II** (werden + Partizip II + haben/sein): in der Zukunft abgeschlossen – *Bis Freitag werde ich den Text überarbeitet haben*. Selten, meist ersetzt durch Perfekt.\n\nIn Nebensätzen mit **wenn, sobald, bis** reicht für die Zukunft das Präsens.',
    achtung: ['Wenn es morgen regnen wird, …', 'Wenn es morgen regnet, …'],
    merke: 'In Kommentar, Erörterung und Leserbrief passt Futur I gut für den **Ausblick** am Schluss: *Die Zahl der Lehrlinge wird weiter sinken, wenn …*',
  },
  {
    id: 'zeitenfolge',
    titel: 'Grundzeit und Zeitenfolge in den Textsorten',
    text: 'Faustregel: **Grundzeit festlegen und beibehalten.** Zeitwechsel nur bei Vor- oder Nachzeitigkeit – also mit gutem Grund.',
    tabelle: {
      kopf: ['Textsorte', 'Grundzeit', 'Rückblick', 'Ausblick'],
      zeilen: [
        ['Zusammenfassung', 'Präsens', 'Perfekt (Vorzeitiges)', 'kaum'],
        ['Textanalyse', 'Präsens', 'Perfekt (Vorzeitiges)', 'kaum'],
        ['Textinterpretation', 'Präsens', 'Perfekt; Präteritum bei Entstehung/Biografie', 'kaum'],
        ['Erörterung', 'Präsens', 'Perfekt (Entwicklung); Präteritum (Beispiele)', 'Futur I im Schluss'],
        ['Kommentar', 'Präsens', 'Perfekt; Präteritum (Anlass)', 'Futur I (Prognose)'],
        ['Leserbrief', 'Präsens', 'Perfekt (Bezug zum Artikel)', 'Futur I (Appell)'],
        ['Meinungsrede', 'Präsens', 'Perfekt; Präteritum (Beispiele)', 'Futur I (Appell)'],
      ],
    },
  },
  {
    id: 'konjunktiv',
    titel: 'Konjunktiv I und II',
    text: '**Konjunktiv I** brauchst du für die **indirekte Rede** – vor allem in der Zusammenfassung und der Textanalyse: *Der Autor betont, die Lehre **sei** unterschätzt.* Wichtige Formen: er sei, habe, werde, könne, müsse, komme, gebe, wisse.\n\nIst der Konjunktiv I gleich wie der Indikativ (meist im Plural: *sie haben*), nimmst du den **Konjunktiv II**: *Die Lehrlinge sagen, sie **hätten** zu wenig Zeit.* Gibt es auch keine eigene Konjunktiv-II-Form, hilft **würde** + Infinitiv.\n\n**Konjunktiv II** drückt außerdem Unwirkliches und Wünsche aus: *Wenn ich mehr Zeit **hätte**, **würde** ich mehr lernen.* Bei sein, haben und den Modalverben nimmst du die eigene Form: wäre, hätte, könnte, müsste – nicht „würde sein“.',
    beispiele: [
      ['Der Ausbildner erklärt, die Kamera erkenne jeden Fehler.', 'Konjunktiv I'],
      ['Die Lehrlinge meinen, sie lernten dadurch mehr. / … sie würden dadurch mehr lernen.', 'Konj. I = Indikativ → Konj. II oder würde'],
      ['Wenn ich Ausbildungsleiter wäre, hätte ich andere Regeln.', 'Unwirkliches'],
    ],
    achtung: ['Wenn ich mehr Zeit haben würde, …', 'Wenn ich mehr Zeit hätte, …'],
  },
  {
    id: 'faelle',
    titel: 'Fälle nach Präpositionen',
    tabelle: {
      kopf: ['Fall', 'Präpositionen', 'Beispiel'],
      zeilen: [
        ['Genitiv', 'wegen, trotz, während, aufgrund, anstatt, innerhalb, außerhalb, mithilfe', '*wegen des Regens, trotz des Verbots, während der Pause*'],
        ['Dativ', 'aus, bei, mit, nach, seit, von, zu, gegenüber', '*mit dem Kunden, seit dem Sommer*'],
        ['Akkusativ', 'durch, für, gegen, ohne, um', '*für den Betrieb, ohne den Ausbildner*'],
        ['Wo? → Dativ / Wohin? → Akkusativ', 'in, an, auf, über, unter, vor, hinter, neben, zwischen', '*Das Werkzeug liegt auf dem Tisch. – Ich lege es auf den Tisch.*'],
      ],
    },
    text: '**n-Deklination:** Manche männliche Nomen bekommen in allen Fällen außer dem Nominativ ein **-n/-en**: der Kunde – den/dem/des Kunden, ebenso Kollege, Mensch, Experte, Praktikant, Lieferant, Student.',
    achtung: ['wegen dem Verbot – mit dem Kunde', 'wegen des Verbots – mit dem Kunden'],
    merke: '„wegen dem“ ist Umgangssprache. In der Matura schreibst du nach wegen, trotz und während den **Genitiv**.',
  },
  {
    id: 'kongruenz',
    titel: 'Kongruenz: was zusammenpasst',
    text: '– **Subjekt und Verb** stimmen in der Zahl überein: *Jeder der Lehrlinge **hat** …* (jeder = Singular), *Der Ausbildner und die Lehrlinge **sind** …*\n– **Relativpronomen** richtet sich nach dem Bezugswort: *die Maschine, **die** …; das Werkstück, **das** …; der Lehrling, **dessen** Werkstück …*\n– Bei Personen ist **„wo“ kein Relativpronomen**: *der Lehrling, **der** …* – nicht „der Lehrling, wo …“\n– **Verben mit Dativ:** helfen, danken, gehören, gefallen, folgen, vertrauen: *Wem gehört das? – **Den** Lehrlingen.*',
    achtung: ['Der Kollege, wo mir geholfen hat, …', 'Der Kollege, der mir geholfen hat, …'],
  },
  {
    id: 'satzbau',
    titel: 'Satzbau und Vergleiche',
    text: '– **Nebensatz:** Das gebeugte Verb steht am Ende: *…, weil er **gekommen ist**.* Nach **denn** bleibt die normale Wortstellung: *…, denn er **ist** gekommen.*\n– **Vergleiche:** Ungleichheit mit **als** (*größer **als***), Gleichheit mit **so … wie** (*so groß **wie***). „als wie“ und „größer wie“ sind falsch.\n– **als / wie bei Zeit:** einmaliges Ereignis in der Vergangenheit mit **als**: ***Als** wir ankamen, …* – „wie wir ankamen“ ist Umgangssprache.\n– **brauchen** mit Infinitiv braucht **zu**: *Du brauchst nicht **zu** kommen.*\n– **Konstruktionsbrüche** vermeiden: Lies lange Sätze am Ende noch einmal ganz – passt der Schluss zum Anfang?',
    achtung: ['…, weil er ist zu spät gekommen. Die Prüfung war schwerer wie gedacht.', '…, weil er zu spät gekommen ist. Die Prüfung war schwerer als gedacht.'],
  },
  {
    id: 'top',
    titel: 'Die häufigsten Grammatikfehler',
    text: '– **Zeitwechsel ohne Grund**, v. a. Präteritum in der Zusammenfassung: *Der Autor schrieb* → schreibt\n– **falsche Verbformen:** er lest, er gehte, gebringt\n– **haben/sein** verwechselt: ich habe gegangen → bin gegangen\n– **nachdem** ohne Vorzeitigkeit: Nachdem er kam → gekommen war\n– **Konjunktiv** fehlt in der indirekten Rede, oder „würde sein/haben“ statt wäre/hätte\n– **Fälle:** wegen dem, trotz dem, mit dem Kunde\n– **Satzbau:** weil + Hauptsatzstellung, „größer wie“, „wie“ statt „als“ bei Zeit\n– **Relativsatz mit „wo“** bei Personen',
  },
  {
    id: 'checkliste',
    titel: 'Checkliste vor der Abgabe',
    text: '– Grundzeit der Textsorte gewählt (meist Präsens) und durchgehend beibehalten?\n– Zeitwechsel nur bei Vor- oder Nachzeitigkeit? nachdem-Sätze geprüft?\n– haben oder sein richtig? Partizip II korrekt? Vokalwechsel in der 2./3. Person?\n– Indirekte Rede im Konjunktiv? wäre/hätte statt würde sein/haben?\n– Genitiv nach wegen, trotz, während?\n– Im Nebensatz das Verb am Ende? Vergleich mit als bzw. so … wie?',
  },
];

const l = (id: string, text: string, regel: string, erklaerung?: string): AufgabeLuecke => ({
  id, typ: 'luecke', frage: 'Wähle die richtige Form.', text, regel, erklaerung,
});

const training: AufgabeLuecke[] = [
  // Präsens
  l('g01', 'Der Lehrling [liest|lest] die Zeichnung genau.', 'praesens', 'lesen: e → ie (du liest, er liest).'),
  l('g02', 'Du [gibst|gebst] mir bitte den Messschieber.', 'praesens'),
  l('g03', 'Er [nimmt|nehmt] die Schutzbrille mit.', 'praesens'),
  l('g04', '[Hilf|Helf|Hilfe] mir bitte beim Tragen!', 'praesens', 'Befehlsform mit Vokalwechsel: hilf!'),
  l('g05', '[Lies|Les|Lese] die Aufgabe zweimal!', 'praesens'),
  l('g06', 'Sie [fährt|fahrt] jeden Tag mit dem Zug in die Berufsschule.', 'praesens'),
  l('g07', 'Du [arbeitest|arbeitst] sehr genau.', 'praesens', 'Stamm auf -t: -e- einschieben.'),
  // Präteritum / Perfekt
  l('g08', 'Gestern [ging|gehte] ich früher nach Hause.', 'vergangenheit'),
  l('g09', 'Der Ausbildner [brachte|bringte] neue Werkzeuge.', 'vergangenheit', 'Gemischtes Verb: bringen – brachte – gebracht.'),
  l('g10', 'Wir [dachten|denkten] an die Prüfung.', 'vergangenheit'),
  l('g11', 'Ich [wusste|wisste|weißte] die Antwort sofort.', 'vergangenheit'),
  l('g12', 'Er hat den Fehler sofort [erkannt|erkennt|erkannte].', 'vergangenheit'),
  l('g13', 'Sie hat die Teile in die Halle [gebracht|gebringt].', 'vergangenheit'),
  l('g14', 'Ich [bin|habe] zur Berufsschule gefahren.', 'vergangenheit', 'Bewegung → sein.'),
  l('g15', 'Wir [sind|haben] zu spät gekommen.', 'vergangenheit'),
  l('g16', 'Ich [habe|bin] den Bericht geschrieben.', 'vergangenheit'),
  l('g17', 'Die Anlage [ist|hat] plötzlich stehen geblieben.', 'vergangenheit', 'bleiben → sein.'),
  l('g18', 'Wir haben früher zurückfahren [müssen|gemusst].', 'vergangenheit', 'Modalverb + Infinitiv: Ersatzinfinitiv „müssen“.'),
  l('g19', 'Ich habe die Aufgabe nicht lösen [können|gekonnt].', 'vergangenheit'),
  l('g20', 'Die Maschine [wurde|würde] gestern repariert.', 'vergangenheit', 'Vergangenheit (Passiv) → wurde.'),
  l('g21', 'Er hat den Fehler [verstanden|verstehen|geversteht].', 'vergangenheit'),
  // Vorzeitigkeit
  l('g22', 'Nachdem wir [angekommen waren|ankamen], bekamen wir Helme.', 'vorzeitigkeit', 'Hauptsatz Präteritum → nachdem-Satz Plusquamperfekt.'),
  l('g23', 'Nachdem sie den Text gelesen [hat|hatte], schreibt sie die Gliederung.', 'vorzeitigkeit', 'Hauptsatz Präsens → nachdem-Satz Perfekt.'),
  l('g24', 'Er [war|hatte] schon gegangen, als ich ankam.', 'vorzeitigkeit'),
  l('g25', 'Nachdem der Fehler gefunden worden [war|ist], lief die Anlage wieder.', 'vorzeitigkeit'),
  // Futur
  l('g26', 'Wenn es morgen [regnet|regnen wird], fahre ich mit dem Bus.', 'futur', 'Im wenn-Satz reicht das Präsens.'),
  l('g27', 'Ich [werde|würde] mich nächste Woche für den Kurs anmelden.', 'futur', 'Sichere Zukunft → Futur I mit „werde“.'),
  l('g28', 'Bis Freitag werde ich den Text überarbeitet [haben|sein].', 'futur'),
  l('g29', 'Sobald die Teile [da sind|da sein werden], beginnen wir.', 'futur'),
  // Konjunktiv
  l('g30', 'Der Autor betont, die Lehre [sei|ist|wäre] zu Unrecht unterschätzt.', 'konjunktiv', 'Indirekte Rede: Konjunktiv I.'),
  l('g31', 'Die Expertin meint, man [müsse|muss] die Grundlagen beherrschen.', 'konjunktiv'),
  l('g32', 'Der Ausbildner erklärt, er [habe|hat] gute Erfahrungen gemacht.', 'konjunktiv'),
  l('g33', 'Die Lehrlinge sagen, sie [hätten|haben] zu wenig Zeit.', 'konjunktiv', 'Konj. I „sie haben“ = Indikativ → Konjunktiv II „hätten“.'),
  l('g34', 'Er sagt, er [komme|kommt] später.', 'konjunktiv'),
  l('g35', 'Wenn ich mehr Zeit [hätte|haben würde], würde ich mehr lesen.', 'konjunktiv', 'Bei haben/sein die eigene Form: hätte, wäre.'),
  l('g36', 'Wenn ich Ausbildungsleiter [wäre|würde sein], gäbe es andere Regeln.', 'konjunktiv'),
  l('g37', 'An deiner Stelle [würde|wurde] ich die Messung wiederholen.', 'konjunktiv'),
  l('g38', 'Die Autorin schreibt, es [gebe|gibt|gäbe] zu wenig Fachkräfte.', 'konjunktiv'),
  // Fälle
  l('g39', 'Wegen [des Regens|dem Regen] fällt die Exkursion aus.', 'faelle'),
  l('g40', 'Trotz [des Verbots|dem Verbot] nutzen viele ihr Handy.', 'faelle'),
  l('g41', 'Während [der Pause|die Pause] bleibt die Halle geschlossen.', 'faelle'),
  l('g42', 'Aufgrund [der Lieferprobleme|den Lieferproblemen] verzögert sich der Auftrag.', 'faelle'),
  l('g43', 'Wir haben mit [dem Kunden|dem Kunde] telefoniert.', 'faelle', 'n-Deklination: der Kunde – dem Kunden.'),
  l('g44', 'Ich frage [den Kollegen|den Kollege] um Hilfe.', 'faelle'),
  l('g45', 'Die Meinung [des Experten|des Experte|vom Experte] ist eindeutig.', 'faelle'),
  l('g46', 'Ich lege das Werkzeug auf [den Tisch|dem Tisch].', 'faelle', 'Wohin? → Akkusativ.'),
  l('g47', 'Das Werkzeug liegt auf [dem Tisch|den Tisch].', 'faelle', 'Wo? → Dativ.'),
  l('g48', 'Wir gehen heute in [die Werkstatt|der Werkstatt].', 'faelle'),
  l('g49', 'Das Handy bleibt während der Arbeit in [dem Spind|den Spind].', 'faelle', 'Wo? (bleibt) → Dativ.'),
  l('g50', 'Ohne [den Ausbildner|dem Ausbildner] dürfen wir die Anlage nicht starten.', 'faelle'),
  // Kongruenz
  l('g51', 'Jeder der Lehrlinge [hat|haben] ein eigenes Werkzeug.', 'kongruenz'),
  l('g52', 'Der Ausbildner und die Lehrlinge [sind|ist] zufrieden.', 'kongruenz'),
  l('g53', 'Der Kollege, [der|wo] mir geholfen hat, ist im dritten Lehrjahr.', 'kongruenz'),
  l('g54', 'Die Maschine, [die|der|das] wir gekauft haben, läuft gut.', 'kongruenz'),
  l('g55', 'Der Lehrling, [dessen|deren|der sein] Werkstück am genauesten war, bekam ein Lob.', 'kongruenz'),
  l('g56', 'Das Werkstück gehört [den Lehrlingen|die Lehrlinge].', 'kongruenz', '„gehören“ verlangt den Dativ.'),
  l('g57', 'Ich danke [dir|dich] für die Hilfe.', 'kongruenz'),
  // Satzbau
  l('g58', 'Ich komme später, weil der Zug [Verspätung hat|hat Verspätung].', 'satzbau', 'Im weil-Satz steht das Verb am Ende.'),
  l('g59', 'Ich komme später, denn der Zug [hat Verspätung|Verspätung hat].', 'satzbau', 'Nach „denn“ normale Wortstellung.'),
  l('g60', 'Die Prüfung war schwerer, [als|wie|als wie] ich dachte.', 'satzbau'),
  l('g61', 'Das neue Modell ist genauso schnell [wie|als] das alte.', 'satzbau'),
  l('g62', '[Als|Wie|Wenn] wir zurückkamen, waren alle müde.', 'satzbau', 'Einmaliges Ereignis in der Vergangenheit → als.'),
  l('g63', 'Du brauchst nicht [zu kommen|kommen].', 'satzbau'),
];

const uebungen: Aufgabe[] = [
  {
    id: 'gu01', typ: 'zuordnen', regel: 'zeiten',
    frage: 'Ordne die Formen den Zeiten zu.',
    paare: [['sie schreibt', 'Präsens'], ['sie schrieb', 'Präteritum'], ['sie hat geschrieben', 'Perfekt'], ['sie hatte geschrieben', 'Plusquamperfekt'], ['sie wird schreiben', 'Futur I'], ['sie wird geschrieben haben', 'Futur II']],
  },
  {
    id: 'gu02', typ: 'kategorien', regel: 'vergangenheit',
    frage: 'Perfekt mit *haben* oder *sein*?',
    kategorien: ['haben', 'sein'],
    elemente: [['gehen', 1], ['schreiben', 0], ['bleiben', 1], ['arbeiten', 0], ['fahren (nach Wien)', 1], ['werden', 1], ['messen', 0], ['einschlafen', 1]],
  },
  {
    id: 'gu03', typ: 'mc', regel: 'zeitenfolge',
    frage: 'Welcher Satz passt in eine **Zusammenfassung**?',
    optionen: ['Der Autor kritisiert, dass Lehrlinge zu wenig Anerkennung bekommen.', 'Der Autor kritisierte, dass Lehrlinge zu wenig Anerkennung bekamen.', 'Der Autor hat kritisiert, dass Lehrlinge zu wenig Anerkennung bekommen hatten.', 'Der Autor wird kritisieren, dass Lehrlinge zu wenig Anerkennung bekommen.'],
    loesung: 0,
    erklaerung: 'Grundzeit der Zusammenfassung ist das Präsens.',
  },
  {
    id: 'gu04', typ: 'mc', regel: 'vorzeitigkeit',
    frage: 'Welcher Satz ist richtig?',
    optionen: ['Nachdem er die Maschine eingerichtet hatte, startete er das Programm.', 'Nachdem er die Maschine einrichtete, startete er das Programm.', 'Nachdem er die Maschine eingerichtet hat, startete er das Programm.', 'Nachdem er die Maschine eingerichtet hatte, startet er das Programm.'],
    loesung: 0,
  },
  {
    id: 'gu05', typ: 'kategorien', regel: 'faelle',
    frage: 'Welcher Fall folgt auf die Präposition?',
    kategorien: ['Genitiv', 'Dativ', 'Akkusativ'],
    elemente: [['wegen', 0], ['trotz', 0], ['während', 0], ['mit', 1], ['seit', 1], ['bei', 1], ['für', 2], ['ohne', 2], ['durch', 2]],
  },
  {
    id: 'gu06', typ: 'text', regel: 'praesens', exakt: true,
    frage: 'Ergänze die Präsensform: Er (sehen) … den Fehler sofort.', loesungen: ['sieht'], platzhalter: 'Verbform',
  },
  {
    id: 'gu07', typ: 'text', regel: 'vergangenheit', exakt: true,
    frage: 'Ergänze das Präteritum: Wir (denken) … nicht daran.', loesungen: ['dachten'], platzhalter: 'Verbform',
  },
  {
    id: 'gu08', typ: 'text', regel: 'konjunktiv', exakt: true,
    frage: 'Setze in den Konjunktiv I: Die Autorin sagt, das Problem (sein) … bekannt.', loesungen: ['sei'], platzhalter: 'Verbform',
  },
  {
    id: 'gu09', typ: 'mc', regel: 'konjunktiv',
    frage: 'Wie gibst du diese Aussage in einer Zusammenfassung wieder? *Huber: „Die Lehrlinge sehen ihre Fehler sofort.“*',
    optionen: ['Huber erklärt, die Lehrlinge sähen ihre Fehler sofort.', 'Huber erklärt: „Die Lehrlinge sehen ihre Fehler sofort.“', 'Huber erklärt, die Lehrlinge sahen ihre Fehler sofort.', 'Huber erklärte, die Lehrlinge sehen ihre Fehler sofort.'],
    loesung: 0,
    erklaerung: 'Konjunktiv I „sie sehen“ ist gleich wie der Indikativ, deshalb Konjunktiv II „sähen“ (oder: „würden … sehen“). Keine Anführungszeichen, Präsens in der Redeeinleitung.',
  },
  {
    id: 'gu10', typ: 'mehrfach', regel: 'satzbau',
    frage: 'Welche Sätze sind richtig? (Mehrere richtig)',
    optionen: ['Ich lerne viel, weil die Matura bald ist.', 'Ich lerne viel, denn die Matura ist bald.', 'Ich lerne viel, weil die Matura ist bald.', 'Die Prüfung war leichter als gedacht.', 'Die Prüfung war leichter wie gedacht.'],
    loesungen: [0, 1, 3],
  },
  {
    id: 'gu11', typ: 'mc', regel: 'konjunktiv',
    frage: 'Welcher Satz ist stilistisch und grammatisch am besten?',
    optionen: ['Wenn ich mehr Zeit hätte, würde ich öfter üben.', 'Wenn ich mehr Zeit haben würde, würde ich öfter üben.', 'Wenn ich mehr Zeit hatte, würde ich öfter üben.', 'Wenn ich mehr Zeit habe, würde ich öfter üben.'],
    loesung: 0,
  },
  {
    id: 'gu12', typ: 'luecke', regel: 'faelle',
    frage: 'Wo? oder Wohin? Wähle den richtigen Fall.',
    text: 'Ich stelle die Kiste in [die Ecke|der Ecke]. Jetzt steht sie in [der Ecke|die Ecke]. Danach hänge ich den Plan an [die Wand|der Wand]; er hängt dann an [der Wand|die Wand].',
  },
  {
    id: 'gu13', typ: 'mc', regel: 'kongruenz',
    frage: 'Welcher Relativsatz ist richtig?',
    optionen: ['Das ist der Betrieb, in dem ich meine Lehre mache.', 'Das ist der Betrieb, wo ich meine Lehre mache, wo mich ausbildet.', 'Das ist der Ausbildner, wo mich ausbildet.', 'Das ist der Betrieb, in den ich meine Lehre mache.'],
    loesung: 0,
  },
  {
    id: 'gu14', typ: 'reihenfolge', regel: 'futur',
    frage: 'Bring die Wörter in die richtige Reihenfolge (Futur II im Nebensatz): *… dass er den Fehler …*',
    elemente: ['bemerkt', 'haben', 'wird'],
    erklaerung: '… dass er den Fehler bemerkt haben wird.',
  },
  {
    id: 'gu15', typ: 'mc', regel: 'futur',
    frage: 'Welcher Satz ist richtig?',
    optionen: ['Wenn die Teile morgen kommen, bauen wir sie gleich ein.', 'Wenn die Teile morgen kommen werden, bauen wir sie gleich ein.', 'Wenn die Teile morgen kommen würden, bauen wir sie gleich ein.', 'Wenn die Teile morgen kamen, bauen wir sie gleich ein.'],
    loesung: 0,
  },
  {
    id: 'gu16', typ: 'text', regel: 'faelle', exakt: true,
    frage: 'Ergänze: Die Meinung des (Kunde) … ist uns wichtig.', loesungen: ['Kunden'], platzhalter: 'Nomen',
  },
  {
    id: 'gu17', typ: 'mc', regel: 'vergangenheit',
    frage: '*wurde* oder *würde*? „Der Kommentar … letzte Woche veröffentlicht.“',
    optionen: ['wurde', 'würde'], loesung: 0, fest: true,
    erklaerung: 'Vergangenheit → wurde. „würde“ ist Konjunktiv II.',
  },
  {
    id: 'gu18', typ: 'kategorien', regel: 'konjunktiv',
    frage: 'Konjunktiv I oder Konjunktiv II?',
    kategorien: ['Konjunktiv I', 'Konjunktiv II'],
    elemente: [['er sei', 0], ['er wäre', 1], ['sie habe', 0], ['sie hätte', 1], ['es gebe', 0], ['es gäbe', 1], ['er könne', 0], ['er könnte', 1]],
  },
  {
    id: 'gu19', typ: 'mehrfach', regel: 'vergangenheit',
    frage: 'Welche Formen sind **falsch**? (Mehrere richtig)',
    optionen: ['er gehte', 'gebringt', 'ich habe gegangen', 'er brachte', 'wir haben gehen müssen', 'sie ist gefahren'],
    loesungen: [0, 1, 2],
  },
  {
    id: 'gu20', typ: 'mc', regel: 'zeitenfolge',
    frage: 'Welche Grundzeit hat ein **Leserbrief**?',
    optionen: ['Präsens', 'Präteritum', 'Perfekt', 'Futur I'], loesung: 0, fest: true,
    erklaerung: 'Rückblick auf den Artikel im Perfekt, Ausblick und Appell gern im Futur I – Grundzeit bleibt Präsens.',
  },
];

const korrektur: Kapitel['korrektur'] = [
  {
    id: 'gf01', typ: 'fehler', regel: 'konjunktiv',
    frage: 'Textkorrektur: Zusammenfassung',
    text: 'Im Bericht „Wenn die Maschine mitdenkt“ {beschrieb|beschreibt|Grundzeit der Zusammenfassung ist das Präsens.} Sabine Kreuzer, wie ein Betrieb künstliche Intelligenz einsetzt. Der Ausbildungsleiter erklärt, die Lehrlinge {sehen|sähen|Indirekte Rede: Konjunktiv I „sie sehen“ = Indikativ, deshalb Konjunktiv II „sähen“.} ihre Fehler sofort. Ein Lehrling betont, er {lernt|lerne|Indirekte Rede: Konjunktiv I.} dadurch mehr. Ältere Fachkräfte {befürchteten,|befürchten,|Kein Zeitwechsel: Präsens.} dass Grundfertigkeiten verloren gehen. Wegen {dem Datenschutz|des Datenschutzes|„wegen“ verlangt den Genitiv.} fordert der Betriebsrat klare Regeln. Die Expertin meint, die KI {wird|werde|Indirekte Rede: Konjunktiv I „werde“.} Fachkräfte nicht ersetzen.',
  },
  {
    id: 'gf02', typ: 'fehler', regel: 'vergangenheit',
    frage: 'Textkorrektur: Bericht über eine Exkursion',
    text: 'Letzte Woche {gehten|gingen|Starkes Verb: gehen – ging – gegangen.} wir mit der Klasse in ein Stahlwerk. Nachdem wir {ankamen,|angekommen waren,|Nach „nachdem“ Vorzeitigkeit: Plusquamperfekt.} bekamen wir Schutzhelme. Der Werksführer {bringte|brachte|Gemischtes Verb: bringen – brachte – gebracht.} uns zuerst in die große Halle. Dort {haben|sind|„gehen“ bildet das Perfekt mit „sein“.} wir an den Hochöfen vorbeigegangen. Die Führung war viel spannender, {wie|als|Nach einem Komparativ steht „als“.} ich gedacht hatte. Leider haben wir schon um drei Uhr zurückfahren {gemusst.|müssen.|Modalverb mit Infinitiv: Ersatzinfinitiv „müssen“.} {Wie|Als|Einmaliges Ereignis in der Vergangenheit: „als“.} wir zurückkamen, waren alle müde.',
  },
  {
    id: 'gf03', typ: 'fehler', regel: 'faelle',
    frage: 'Textkorrektur: Leserbrief',
    text: 'Sehr geehrter Herr Lindner, {trotz dem großen Interesse|trotz des großen Interesses|„trotz“ verlangt den Genitiv.} an Ihrem Kommentar muss ich widersprechen. Ein Lehrling, {wo|der|Bei Personen ist „wo“ kein Relativpronomen.} bei uns im dritten Lehrjahr ist, nutzt sein Handy für Messprotokolle. Wir telefonieren damit auch mit {dem Kunde.|dem Kunden.|n-Deklination: der Kunde – dem Kunden.} {Wegen dem Verbot|Wegen des Verbots|„wegen“ verlangt den Genitiv.} müssten wir alles auf Papier notieren. Ich lege mein Handy bei der Arbeit immer in {dem Spind.|den Spind.|Wohin? → Akkusativ.} Jeder von uns {wissen,|weiß,|„jeder“ ist Singular → weiß.} wann das Handy weg muss. Klare Regeln wären klüger {wie|als|Nach einem Komparativ steht „als“.} ein Verbot.',
  },
  {
    id: 'gf04', typ: 'fehler', regel: 'satzbau',
    frage: 'Textkorrektur: Kommentar',
    text: 'Viele Betriebe klagen, weil sie {finden keine Lehrlinge.|keine Lehrlinge finden.|Im weil-Satz steht das Verb am Ende.} Doch wer gute Leute sucht, muss auch etwas bieten. Wenn ich Ausbildungsleiter {sein würde,|wäre,|Bei „sein“ die eigene Konjunktiv-II-Form: wäre.} würde ich zuerst die Bezahlung verbessern. Sobald die Bezahlung {besser sein wird,|besser ist,|Im sobald-Satz reicht das Präsens für die Zukunft.} bewerben sich auch wieder mehr Jugendliche. Man braucht für einen guten Beruf nicht {studieren.|zu studieren.|„brauchen“ mit Infinitiv: mit „zu“.} Eine Lehre ist mindestens so wertvoll {als|wie|Gleichheit: „so … wie“.} ein Studium. {Die Lehrlinge|Den Lehrlingen|„gehören“ verlangt den Dativ: Wem gehört …?} gehört die Zukunft.',
  },
];

export const grammatik: Kapitel = {
  id: 'grammatik',
  titel: 'Grammatik',
  kurz: 'Zeiten und Zeitenfolge, Konjunktiv, Fälle, Kongruenz, Satzbau',
  abzeichen: { symbol: '⚙️', name: 'Grammatik-Profi' },
  lernziel: 'Du bildest alle Zeitformen richtig, hältst die Grundzeit deiner Textsorte ein, drückst Vorzeitigkeit korrekt aus, gibst Aussagen im Konjunktiv wieder, verwendest nach Präpositionen den richtigen Fall und vermeidest typische Satzbaufehler.',
  abschnitte,
  uebungen,
  training: {
    titel: 'Formen-Training',
    info: 'richtige Form wählen',
    text: 'Wähle die richtige Form – Verben, Zeiten, Konjunktiv, Fälle und Satzbau.',
    pool: training,
  },
  korrektur,
  korrekturHinweis: 'Tippe alle Wörter oder Wortgruppen mit Grammatikfehlern an – falsche Zeiten und Verbformen, fehlender Konjunktiv, falsche Fälle, Satzbau.',
  schreibaufgabe: 'zusammenfassung-ki',
  schreibHinweis: 'Die **Zusammenfassung** ist die Textsorte, in der Grammatik am meisten zählt: durchgehend **Präsens**, Aussagen von Personen im **Konjunktiv I** – und sauberer Satzbau.',
  testMinuten: 12,
  test: () => mischen([
    ...auswahl(training, 6),
    ...auswahl(uebungen, 6),
    ...auswahl(korrektur, 1),
  ]),
};
