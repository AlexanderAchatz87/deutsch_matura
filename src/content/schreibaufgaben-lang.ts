import type { Schreibaufgabe } from '../types';

// Weitere Schreibaufgaben – alle Textbeilagen eigens für dieses Training verfasst;
// Medien, Personen, Betriebe und Umfragen sind erfunden.

export const WEITERE_AUFGABEN: Schreibaufgabe[] = [
  {
    id: 'kommentar-viertagewoche',
    textsorte: 'Kommentar',
    thema: 'Vier-Tage-Woche in der Lehre',
    situation: 'Die Tageszeitung *Die Landespost* hat eine Jugendseite mit dem Titel „Junge Stimmen“, auf der Lehrlinge und Schüler Kommentare zu aktuellen Themen veröffentlichen. Anlass ist ein Bericht über einen Metallbaubetrieb, der für seine Lehrlinge die Vier-Tage-Woche eingeführt hat. Du schreibst einen Kommentar für diese Seite.',
    arbeitsauftraege: [
      'Stelle das Modell des Betriebs kurz dar.',
      'Bewerte die Argumente der Befürworter und der Kritiker, die im Bericht genannt werden.',
      'Beziehe klar Stellung zur Frage, ob die Vier-Tage-Woche ein Modell für alle Lehrbetriebe sein sollte.',
    ],
    woerter: [405, 495],
    minuten: 105,
    beilage: {
      titel: 'Freitag frei – auch in der Lehre?',
      untertitel: 'Ein Metallbaubetrieb testet die Vier-Tage-Woche für Lehrlinge',
      autor: 'Martin Pichler',
      quelle: 'Bericht in: Die Landespost (fiktive Tageszeitung), 2. Dezember 2026',
      text: `Wenn bei Hofer Metallbau am Donnerstag um 16.30 Uhr die Hallentore schließen, beginnt für die zwölf Lehrlinge des Betriebs das Wochenende. Seit März arbeiten sie nur noch von Montag bis Donnerstag, dafür an diesen Tagen jeweils neun Stunden. Ihre Wochenarbeitszeit sinkt damit auf 36 Stunden, die Lehrlingsentschädigung bleibt gleich. Die Berufsschulzeiten ändern sich nicht.

„Wir finden kaum noch Lehrlinge, die zu uns passen“, erklärt Geschäftsführerin Andrea Hofer. „Mit der Vier-Tage-Woche wollen wir zeigen, dass ein Handwerksbetrieb modern sein kann.“ Der Erfolg gibt ihr bisher recht: Für den kommenden Herbst hat der Betrieb dreimal so viele Bewerbungen erhalten wie im Vorjahr. Auch die Krankenstände der Lehrlinge seien deutlich zurückgegangen.

Die Lehrlinge sind großteils zufrieden. „Am Freitag kann ich in Ruhe für die Berufsschule lernen oder einfach ausschlafen“, sagt Simon, der im dritten Lehrjahr ist. Seine Kollegin Jana nutzt den freien Tag für einen Vorbereitungskurs zur Lehre mit Matura. Andere sehen das Modell kritischer. „Neun Stunden sind lang. Am Donnerstagnachmittag bin ich oft so müde, dass ich mich kaum noch konzentrieren kann“, gibt ein 16-jähriger Lehrling zu.

Genau hier setzen die Kritiker an. Die Sicherheitsfachkraft des Betriebs warnt, dass die Unfallgefahr gegen Ende eines langen Arbeitstages steige. Der Obmann eines regionalen Gewerbevereins hält das Modell für kleine Betriebe kaum umsetzbar: „Wer Kunden hat, die auch am Freitag einen Monteur brauchen, kann seine Werkstatt nicht einfach zusperren.“ Zudem fürchten manche Ausbildner, dass weniger Zeit im Betrieb auch weniger Übung bedeute. Gerade im ersten Lehrjahr brauche es viele Wiederholungen, bis Handgriffe sitzen.

Andrea Hofer kennt diese Einwände. Ihr Betrieb hat deshalb die Pausen am Nachmittag verlängert und gefährliche Arbeiten auf den Vormittag gelegt. Ob das Modell bleibt, will sie im Sommer gemeinsam mit den Lehrlingen entscheiden. „Ich glaube nicht, dass die Vier-Tage-Woche für jeden Betrieb passt“, sagt sie. „Aber wer gute Lehrlinge will, muss sich etwas einfallen lassen.“`,
    },
    steckbrief: [
      { titel: 'Was ist ein Kommentar?', text: 'Eine **journalistische Textsorte**, die auf die Meinungsbildung der Leser abzielt. Du äußerst deinen **Standpunkt** zu einem öffentlich diskutierten Thema – bei der Matura meist in einer Rolle, die vom Thema betroffen ist (hier: als Lehrling). Der Kommentar ist für eine **Veröffentlichung** gedacht.' },
      { titel: 'Eckdaten', text: '– Umfang: **270–330, 405–495 oder 540–660 Wörter** (steht in der Aufgabe)\n– situativer Kontext: erforderlich\n– Schreibhandlungen: **Argumentation**, Deskription, Evaluation, Explikation, Narration, Rekapitulation' },
      { titel: 'Aufbau', text: '– **Einleitung:** Problemstellung anhand der Textbeilage, knapp der Sachverhalt, der für deine Argumentation nötig ist\n– **Hauptteil:** Argumentation, z. B. These – Argumente mit Beleg – Schlussfolgerung; Argumente einzeln erkennbar und miteinander verbunden\n– **Schluss:** **klare Positionierung**, gern pointiert' },
      { titel: 'Sprache und Stil', text: '– **Verdichtung und Zuspitzung:** auf den Punkt, pointiert\n– gezielte rhetorische Mittel: Fragen, Ellipsen, Kurzsätze\n– **unpersönlich formulieren** – in der Regel kein „ich“\n– ein Titel ist üblich und darf gern zugespitzt sein' },
      { titel: 'Typische Fehler', text: '– keine klare Position, nur „einerseits – andererseits“\n– Bericht nacherzählt statt bewertet\n– ständig „ich finde“, „meiner Meinung nach“\n– kein Bezug zur Textbeilage\n– Schluss ohne klare Position' },
    ],
    checkliste: [
      'Zugespitzter Titel',
      'Einleitung: Problem und Anlass mit Bezug zum Bericht (Titel, Medium, Datum)',
      'Modell des Betriebs knapp dargestellt (Arbeitsauftrag 1)',
      'Argumente von Befürwortern und Kritikern bewertet, nicht nur aufgezählt (Arbeitsauftrag 2)',
      'Eigene Argumente ergänzt, z. B. aus deinem Lehrbetrieb',
      'Klare Stellungnahme am Schluss (Arbeitsauftrag 3)',
      'Unpersönlich formuliert, kaum „ich“',
      'Rhetorische Mittel gezielt eingesetzt: Frage, Kurzsatz, Gegensatz',
      'Wortanzahl zwischen 405 und 495',
      'Grundzeit Präsens; Kommas vor dass, weil, wenn geprüft',
    ],
    formulierungshilfen: [
      { titel: 'Einstieg', beispiele: ['Freitag frei – klingt nach Traumjob. Doch …', 'Was die Landespost am 2. Dezember berichtet, sorgt in vielen Werkstätten für Gesprächsstoff: …'] },
      { titel: 'Bewerten', beispiele: ['Das stärkste Argument der Befürworter ist …', 'Dieser Einwand greift zu kurz, denn …', 'Ernst zu nehmen ist dagegen die Warnung vor …', 'Wer so argumentiert, übersieht …'] },
      { titel: 'Zuspitzen', beispiele: ['Die Antwort ist klar: …', 'Ein Modell für alle? Nein. Ein Vorbild? Unbedingt.', 'Am Ende entscheidet nicht der Kalender, sondern …'] },
    ],
    kriterien: [
      'Knappe Darlegung des Sachverhalts mit Bezug zur Textbeilage',
      'Klare eigene Position (These aufgegriffen oder formuliert)',
      'Relevanz und Haltbarkeit der Argumentation für Sachverhalt und interessierte Öffentlichkeit',
      'Selbstständige Fortführung der Gedanken: Ergänzung, Erweiterung oder Widerlegung der Argumente aus der Beilage',
      'Einleitung mit Problemstellung; Hauptteil mit erkennbaren und verbundenen Argumenten; Schluss mit klarer Positionierung',
      'Gezielter Einsatz rhetorischer Mittel und Stilmittel (Fragen, Ellipsen, Kurzsätze); Verdichtung und Zuspitzung',
      'In der Regel unpersönliche Formulierungen (Vermeidung von „ich“)',
      'Umfang 405–495 Wörter',
    ],
  },
  {
    id: 'meinungsrede-lehre',
    textsorte: 'Meinungsrede',
    thema: 'Lehre mit Matura – ein Weg mit Zukunft',
    situation: 'Deine frühere Mittelschule veranstaltet einen Berufsinfoabend für die Schüler der 4. Klassen und ihre Eltern. Du wirst eingeladen, als Lehrling mit Matura eine Rede zu halten. Zur Vorbereitung hast du einen Artikel über das Image der Lehre gelesen.',
    arbeitsauftraege: [
      'Gib die Ergebnisse der Umfrage aus dem Artikel kurz wieder.',
      'Setze dich mit zwei Vorurteilen gegenüber der Lehre auseinander.',
      'Überzeuge dein Publikum davon, die Lehre mit Matura als gleichwertigen Bildungsweg ernst zu nehmen.',
    ],
    woerter: [540, 660],
    minuten: 120,
    beilage: {
      titel: 'Die Lehre hat ein Imageproblem',
      untertitel: 'Warum viele Eltern ihren Kindern eher zur Schule raten – und was Betriebe dagegen tun',
      autor: 'Katharina Steiner',
      quelle: 'Artikel in: Bildung heute (fiktives Onlinemagazin), 14. Oktober 2026',
      text: `Sechs von zehn Eltern würden ihrem Kind eher zu einer höheren Schule als zu einer Lehre raten. Das ist das Ergebnis einer Umfrage des Meinungsforschungsinstituts Panorama unter 1000 Eltern von 13- bis 15-Jährigen. Als Gründe nennen die Befragten vor allem bessere Verdienstmöglichkeiten (58 Prozent), mehr Ansehen in der Gesellschaft (44 Prozent) und die Möglichkeit, später zu studieren (41 Prozent). Nur jeder fünfte Elternteil wusste, dass man die Matura auch während der Lehre ablegen kann.

Gleichzeitig suchen Betriebe so dringend wie nie nach Nachwuchs. Allein im Maschinen- und Metallbereich bleiben in vielen Regionen Lehrstellen unbesetzt. „Wir haben moderne Werkstätten, CNC-Maschinen und 3D-Drucker – aber viele Eltern denken bei der Lehre immer noch an schmutzige Hände und schlechte Bezahlung“, sagt Robert Gruber, Ausbildungsleiter eines Anlagenbauers.

Dabei halten viele Vorurteile einer genaueren Prüfung nicht stand. Fachkräfte mit Lehrabschluss verdienen in technischen Berufen oft mehr als Absolventen mancher Studienrichtungen, vor allem in den ersten Berufsjahren. Mit der Lehre mit Matura steht außerdem der Weg an Fachhochschulen und Universitäten offen. Die Vorbereitungskurse sind für Lehrlinge kostenlos, ein Teil davon findet während der Arbeitszeit statt.

Die Bildungsberaterin Sandra Holzer kennt die Sorgen der Eltern: „Viele haben Angst, dass sich ihr Kind mit 15 zu früh festlegt.“ Diese Angst sei verständlich, aber oft unbegründet. Wer eine Lehre abschließt, könne sich weiterbilden, die Meisterprüfung machen oder ein eigenes Unternehmen gründen. „Die Frage ist nicht: Lehre oder Matura? Heute geht beides.“

Einige Betriebe gehen inzwischen neue Wege, um Jugendliche und Eltern zu überzeugen. Sie laden ganze Schulklassen zu Schnuppertagen ein, schicken Lehrlinge als Botschafter in Schulen und bieten eigene Elternabende an. „Am meisten überzeugt es, wenn junge Menschen selbst erzählen, was sie in ihrer Lehre erleben“, sagt Gruber. Denn am Ende, so die Umfrage, lassen sich Jugendliche bei der Berufswahl vor allem von zwei Gruppen beraten: von ihren Eltern – und von Gleichaltrigen.`,
    },
    steckbrief: [
      { titel: 'Was ist eine Meinungsrede?', text: 'Die **Druckfassung einer Rede**, mit der du ein bestimmtes Publikum von deiner Position zu einem aktuellen Thema **überzeugen** willst. Du argumentierst, sprichst das Publikum direkt an, setzt rhetorische Mittel ein und bist anschaulich.' },
      { titel: 'Eckdaten', text: '– Umfang: **405–495 oder 540–660 Wörter**\n– situativer Kontext: erforderlich (wer spricht, vor wem, wo?)\n– Schreibhandlungen: **Argumentation**, Deskription, Explikation, Narration, Rekapitulation' },
      { titel: 'Aufbau', text: '– **Einstieg:** Anrede, dann ein Aufhänger: aktueller Anlass, überraschende Zahl, Zitat, Frage oder deine eigene Rolle\n– **Hauptteil:** Argumente reihend (mit Steigerung, das stärkste zuletzt) oder dialektisch (These – Antithese – Synthese); Beispiele und überprüfbare Zahlen aus der Beilage\n– **Schluss:** Zusammenfassung, Ausblick, **Appell**; Dank fürs Zuhören' },
      { titel: 'Sprache und Stil', text: '– **direkte Anrede** des Publikums: *Liebe Eltern, …; Sie kennen das …*\n– rhetorische Mittel: Frage, Anapher, Dreierfigur, Kontrast, Wir-Form\n– **einfache Sätze** – die Rede soll man beim Zuhören verstehen\n– bewusste **Wiederholungen** (Redundanz) helfen dem Publikum, den Kernsatz zu behalten' },
      { titel: 'Typische Fehler', text: '– Anrede oder Bezug zum Publikum fehlt\n– klingt wie ein Aufsatz statt wie eine Rede\n– nur Meinung, keine Belege und Beispiele\n– Umfrage aus der Beilage nicht oder falsch wiedergegeben\n– kein Appell am Schluss' },
    ],
    checkliste: [
      'Anrede passend zum Publikum (Schüler und Eltern)',
      'Einstieg mit Aufhänger: Zahl, Frage, Erlebnis',
      'Eigene Rolle genannt (Lehrling mit Matura)',
      'Umfrageergebnisse richtig wiedergegeben (Arbeitsauftrag 1)',
      'Zwei Vorurteile aufgegriffen und widerlegt (Arbeitsauftrag 2)',
      'Argumente mit Beispielen aus deiner Lehre und Zahlen aus der Beilage',
      'Rhetorische Mittel: Fragen, Wiederholung, Dreierfigur',
      'Appell und Dank am Schluss (Arbeitsauftrag 3)',
      'Wortanzahl zwischen 540 und 660',
      'Kurze, klare Sätze; Grundzeit Präsens',
    ],
    formulierungshilfen: [
      { titel: 'Einstieg', beispiele: ['Sehr geehrte Eltern, liebe Schüler der 4. Klassen,', 'vor vier Jahren bin ich genau dort gesessen, wo ihr heute sitzt.', 'Sechs von zehn Eltern raten ihrem Kind von einer Lehre ab. Ich bin heute hier, um Ihnen zu zeigen, warum …'] },
      { titel: 'Vorurteile widerlegen', beispiele: ['Vielleicht denken Sie jetzt: Eine Lehre ist doch eine Sackgasse. Das Gegenteil ist der Fall: …', 'Man hört oft, … Doch die Zahlen sprechen eine andere Sprache.', 'Ich kann Ihnen aus eigener Erfahrung sagen: …'] },
      { titel: 'Appell und Schluss', beispiele: ['Darum bitte ich Sie: Schauen Sie sich die Lehre genau an, bevor Sie entscheiden.', 'Lehre oder Matura? Lehre und Matura!', 'Vielen Dank für Ihre Aufmerksamkeit.'] },
    ],
    kriterien: [
      'Direkte Adressierung und Überzeugung des Publikums (Schüler der 4. Klassen und Eltern)',
      'Darlegung des Anlasses mit Bezug zur Textbeilage, Umfrageergebnisse korrekt wiedergegeben',
      'Klare eigene Position, gestützt durch schlüssige Argumente, konkrete Beispiele und überprüfbare Daten',
      'Einstieg mit Aufhänger (Anlass, überraschende Mitteilung, Zitat, Anrede, eigene Rolle)',
      'Hauptteil: schlüssige Reihenfolge der Argumente (z. B. Steigerung oder These – Antithese – Synthese)',
      'Schluss mit Zusammenfassung, Ausblick oder Appell',
      'Rhetorische und argumentative sprachliche Mittel, einfache Sätze, bewusste Wiederholungen',
      'Umfang 540–660 Wörter',
    ],
  },
  {
    id: 'eroerterung-social-media',
    textsorte: 'Erörterung',
    thema: 'Soziale Netzwerke erst ab 16?',
    situation: 'Ob Kinder und Jugendliche soziale Netzwerke erst ab 16 Jahren nutzen dürfen sollen, wird auch in Österreich heftig diskutiert. Der folgende Bericht stellt die wichtigsten Positionen vor.',
    arbeitsauftraege: [
      'Stelle die Problematik anhand der Textbeilage dar.',
      'Erörtere Argumente für und gegen eine gesetzliche Altersgrenze von 16 Jahren.',
      'Komm zu einer begründeten Schlussfolgerung.',
    ],
    woerter: [540, 660],
    minuten: 120,
    beilage: {
      titel: 'Schutz oder Bevormundung?',
      untertitel: 'Die Debatte über eine Altersgrenze für soziale Netzwerke',
      autor: 'Lukas Brandstätter',
      quelle: 'Bericht in: Die Landespost (fiktive Tageszeitung), 20. November 2026',
      text: `Australien hat es vorgemacht: Seit Ende 2025 dürfen Jugendliche unter 16 Jahren dort keine Konten auf großen Plattformen wie Instagram oder TikTok mehr haben. Auch in Europa fordern immer mehr Politiker, Ärzte und Elternverbände eine ähnliche Regel. Kritiker halten ein solches Verbot dagegen für wirkungslos und für einen Eingriff in die Freiheit junger Menschen.

Die Befürworter verweisen vor allem auf die Gesundheit. Die Kinder- und Jugendpsychiaterin Dr. Claudia Reiter beobachtet in ihrer Praxis seit Jahren mehr Schlafstörungen, Angstzustände und Essstörungen. „Die Plattformen sind so gebaut, dass man nicht aufhören kann. Ein 12-jähriges Gehirn ist dagegen machtlos“, sagt sie. Dazu kämen Cybermobbing, gefährliche Mutproben und Inhalte, die für Kinder nicht geeignet seien. Viele Eltern fühlen sich überfordert. „Wenn alle in der Klasse auf TikTok sind, kann ich meinem Sohn das nicht allein verbieten“, erzählt eine Mutter aus Wels. Eine gesetzliche Grenze würde Familien diesen Druck abnehmen.

Die Gegner sehen das anders. Der Medienpädagoge Florian Huber hält ein Verbot für den falschen Weg: „Jugendliche finden immer einen Weg. Sie geben ein falsches Alter an oder nutzen das Konto der älteren Schwester.“ Wirksamer sei es, Medienkompetenz in der Schule zu stärken und Eltern besser zu informieren. Datenschützer warnen außerdem: Um das Alter zu überprüfen, müssten alle Nutzer ihre Identität nachweisen – auch Erwachsene. Und nicht zuletzt seien soziale Netzwerke für viele Jugendliche ein wichtiger Ort, um Freundschaften zu pflegen, sich zu informieren oder kreativ zu sein. Gerade Jugendliche in ländlichen Regionen oder mit seltenen Interessen fänden dort Gleichgesinnte.

Zwischen diesen Positionen gibt es Vorschläge für einen Mittelweg. Manche Experten fordern nicht ein Verbot, sondern strengere Regeln für die Plattformen selbst: keine endlosen Feeds für Minderjährige, keine Werbung, die sich an Kinder richtet, und Konten, die standardmäßig privat sind. Andere schlagen vor, dass Jugendliche ab 13 Jahren nur mit Zustimmung der Eltern ein Konto eröffnen dürfen.

Eine Umfrage der Landespost unter 500 Lesern zeigt, wie gespalten die Meinungen sind: 54 Prozent sprechen sich für eine Altersgrenze von 16 Jahren aus, 38 Prozent dagegen, der Rest ist unentschlossen. Unter den befragten Jugendlichen ist das Bild umgekehrt – hier lehnen drei Viertel ein Verbot ab.`,
    },
    steckbrief: [
      { titel: 'Was ist eine Erörterung?', text: 'Eine **schriftliche Auseinandersetzung mit einem strittigen Thema**. Du betrachtest das Thema **von mehreren Seiten** – anhand der Textbeilage, deiner eigenen Position und weiterer relevanter Positionen – und kommst zu einer begründeten Schlussfolgerung. Die Erörterung ist eine **schulische** Textsorte.' },
      { titel: 'Eckdaten', text: '– Umfang: **405–495 oder 540–660 Wörter**\n– situativer Kontext: **kein** von der Prüfungssituation abweichender Kontext – keine Anrede, kein Brief\n– Schreibhandlungen: **Argumentation**, Deskription, Evaluation, Explikation, Narration, Rekapitulation' },
      { titel: 'Aufbau', text: '– **Einleitung:** Problemstellung anhand der Textbeilage, die Streitfrage\n– **Hauptteil:** Argumentation in einer von drei Varianten: (1) These – Argumente mit Beleg oder Einschränkung – Schlussfolgerung, (2) Fragestellung – Abwägung – Antwort, (3) Problemstellung – Abwägung – Lösungsversuch\n– Argumente sind einzeln gut erkennbar und miteinander verbunden (Gegensatz, Stützung, Einschränkung); **Gegenargumente** werden berücksichtigt\n– **Schluss:** Einordnung in einen größeren Zusammenhang, eventuell Ausblick' },
      { titel: 'Ein Argument baust du so', text: '**Behauptung** (These) → **Begründung** (weil …) → **Beleg oder Beispiel** (aus der Beilage, aus Betrieb, Schule, Alltag) → **Rückbezug** zur Streitfrage' },
      { titel: 'Sprache', text: '– Verben der Meinungsäußerung: *behaupten, bezweifeln, einräumen, entgegnen*\n– abtönende Wörter: *wohl, durchaus, kaum, zweifellos*\n– Verknüpfungen: *zwar … aber, dennoch, folglich, im Gegensatz dazu*\n– sachlicher Stil, Präsens' },
      { titel: 'Typische Fehler', text: '– nur eine Seite betrachtet\n– Argumente nur aufgezählt, ohne Begründung und Beispiel\n– Argumente aus der Beilage abgeschrieben statt weitergedacht\n– Schluss widerspricht dem Hauptteil oder bringt neue Argumente\n– Anrede oder Brief-Elemente, obwohl kein Kontext verlangt ist' },
    ],
    checkliste: [
      'Einleitung mit Problemstellung und Bezug zur Beilage (Arbeitsauftrag 1)',
      'Streitfrage klar formuliert',
      'Mindestens je zwei Pro- und Kontra-Argumente (Arbeitsauftrag 2)',
      'Jedes Argument mit Begründung und Beispiel',
      'Eigene Gedanken, die über die Beilage hinausgehen',
      'Argumente verknüpft: zwar … aber, dagegen spricht, darüber hinaus',
      'Begründete Schlussfolgerung, die zum Hauptteil passt (Arbeitsauftrag 3)',
      'Keine Anrede, sachlicher Stil',
      'Wortanzahl zwischen 540 und 660',
      'Präsens; Kommas bei Nebensätzen und Einschüben geprüft',
    ],
    formulierungshilfen: [
      { titel: 'Einleitung', beispiele: ['Sollen soziale Netzwerke erst ab 16 erlaubt sein? Diese Frage wird spätestens seit …', 'Im Bericht „…“ von … wird deutlich, wie gespalten die Meinungen sind.'] },
      { titel: 'Argumentieren', beispiele: ['Für eine Altersgrenze spricht vor allem, dass …', 'Dieses Argument wird dadurch gestützt, dass …', 'Ein Beispiel dafür ist …', 'Dagegen lässt sich einwenden, dass …', 'Zwar …, doch …', 'Noch schwerer wiegt …'] },
      { titel: 'Schluss', beispiele: ['Wägt man die Argumente ab, zeigt sich, dass …', 'Daraus folgt, dass …', 'Entscheidend wird in Zukunft sein, …'] },
    ],
    kriterien: [
      'Ausgewogene Berücksichtigung möglichst aller Perspektiven der Beteiligten',
      'Relevanz und Haltbarkeit der Argumentation; Berücksichtigung von Gegenargumenten',
      'Selbstständige Fortführung der Gedanken (Ergänzung, Erweiterung oder Widerlegung der Argumente der Beilage)',
      'Einleitung mit Problemstellung anhand der Textbeilage',
      'Hauptteil in einer anerkannten Variante (These – Argumente – Schlussfolgerung; Fragestellung – Abwägung – Antwort; Problemstellung – Abwägung – Lösungsversuch); Argumente erkennbar und verbunden',
      'Schluss mit Einordnung in einen größeren Zusammenhang, eventuell Ausblick',
      'Verben der Meinungsäußerung, abtönende Partikeln, Konjunktionen und andere Verknüpfungsmittel',
      'Kein von der Prüfungssituation abweichender Kontext (keine Anrede, kein Brief)',
      'Umfang 540–660 Wörter',
    ],
  },
  {
    id: 'textanalyse-haende',
    textsorte: 'Textanalyse',
    thema: 'Der Wert der Handarbeit',
    situation: 'Der Kommentar „Hände, die denken“ ist in der Tageszeitung *Die Landespost* erschienen. Der Autor verteidigt darin die handwerkliche Ausbildung. Analysiere, wie er seine Leser überzeugen will.',
    arbeitsauftraege: [
      'Fasse die Position des Autors kurz zusammen.',
      'Analysiere den Aufbau der Argumentation.',
      'Untersuche die sprachlichen und rhetorischen Mittel und erkläre ihre Wirkung auf die Leser.',
    ],
    woerter: [540, 660],
    minuten: 120,
    beilage: {
      titel: 'Hände, die denken',
      untertitel: 'Warum wir das Handwerk unterschätzen',
      autor: 'Andreas Wimmer',
      quelle: 'Kommentar in: Die Landespost (fiktive Tageszeitung), 25. November 2026',
      text: `Wer heute 15 ist und sagt, er wolle Mechatroniker werden, erntet oft einen mitleidigen Blick. Schade, heißt es dann, er hätte doch das Zeug zu mehr. Zu mehr? Als zu einem Beruf, ohne den kein Zug fährt, kein Spital funktioniert und keine Fabrik produziert?

Wir haben uns angewöhnt, Bildung in Stockwerke zu teilen. Ganz oben sitzt die Universität, darunter die Schule, und irgendwo im Keller, zwischen Öl und Spänen, vermuten wir die Lehre. Dieses Bild ist nicht nur ungerecht. Es ist falsch.

Erstens: Handwerk ist Kopfarbeit. Wer eine CNC-Maschine programmiert, rechnet, plant und prüft – oft genauer als mancher Schreibtischtäter. Ein Fehler von einem Zehntelmillimeter kann ein Werkstück wertlos machen. Ein Fehler in einer Präsentation dagegen fällt manchmal niemandem auf.

Zweitens: Die Wirtschaft braucht diese Köpfe. Jedes Jahr bleiben Tausende Lehrstellen unbesetzt, während an manchen Universitäten Hörsäle überquellen. Wir bilden Menschen für Berufe aus, die es kaum gibt, und lassen jene Berufe verkümmern, die wir täglich brauchen. Ist das klug? Ist das gerecht? Ist das zukunftsfähig?

Drittens: Handwerk macht zufrieden. Wer am Abend auf ein Werkstück schaut, das er selbst gefertigt hat, weiß, was er geleistet hat. Er muss nicht in Excel-Tabellen nach dem Sinn seiner Arbeit suchen. Er hält ihn in der Hand.

Natürlich wird man einwenden, dass Akademiker im Durchschnitt mehr verdienen. Das mag stimmen – im Durchschnitt. Doch ein guter Facharbeiter mit Meisterprüfung muss den Vergleich mit vielen Bürojobs nicht scheuen. Und wer will, kann heute mit der Lehre mit Matura ohnehin beides haben: die Werkbank und den Hörsaal.

Es ist Zeit, die Stockwerke abzureißen. Eltern sollten ihre Kinder nicht in eine Richtung drängen, nur weil sie besser klingt. Schulen sollten die Lehre nicht als Plan B präsentieren, sondern als Plan A für alle, die mit Kopf und Hand arbeiten wollen. Und wir alle sollten uns daran erinnern, wer unsere Häuser baut, unsere Autos repariert und unsere Maschinen am Laufen hält.

Hände, die arbeiten, denken mit. Es wird Zeit, dass wir das auch tun.`,
    },
    steckbrief: [
      { titel: 'Was ist eine Textanalyse?', text: 'Die **Beschreibung eines nicht-fiktionalen Textes** (z. B. Kommentar, Rede, Bericht) nach einer Analyse vor allem **sprachlicher und formaler**, aber auch inhaltlicher Aspekte. Du arbeitest mit **Textbelegen und Zitaten** – aber du **interpretierst nicht** und gibst keine persönlichen Geschmacksurteile ab.' },
      { titel: 'Eckdaten', text: '– Umfang: **405–495 oder 540–660 Wörter**\n– situativer Kontext: **kein** abweichender Kontext\n– Schreibhandlungen: Deskription, Explikation, Narration, Rekapitulation' },
      { titel: 'Aufbau', text: '– **Einleitung (knapp):** Basisinformationen – Textsorte, Titel, Autor, Medium, Erscheinungsdatum – und Thema\n– **Hauptteil:** Analyse formaler, syntaktischer und inhaltlicher Elemente: Aufbau und Argumentationsstruktur, sprachliche und rhetorische Mittel **mit Zitat und Wirkung**, Leserlenkung, Absicht (Intention)\n– **Schluss:** Zusammenfassung der Analyse, ggf. Einschätzung, ob der Text seine Funktion erfüllt – **auf Basis deiner Belege**' },
      { titel: 'Der Analyse-Dreischritt', text: '**Mittel benennen** (Fachbegriff) → **zitieren** (mit Absatz- oder Zeilenangabe) → **Wirkung erklären**.\n\n*Der Autor verwendet eine rhetorische Frage („Zu mehr?“, Abs. 1), die den Leser zum Widerspruch herausfordert und die abwertende Haltung als unbegründet erscheinen lässt.*' },
      { titel: 'Typische Fehler', text: '– Inhalt nacherzählt statt analysiert\n– Stilmittel nur aufgezählt, ohne Wirkung\n– keine Zitate oder Belege\n– eigene Meinung zum Thema („Ich finde auch, dass die Lehre …“)\n– Fachbegriffe falsch verwendet' },
    ],
    checkliste: [
      'Einleitung mit Textsorte, Titel, Autor, Medium, Datum und Thema',
      'Position des Autors kurz zusammengefasst (Arbeitsauftrag 1)',
      'Aufbau beschrieben: Einstieg, These, drei Argumente, Einwand, Appell (Arbeitsauftrag 2)',
      'Mindestens vier sprachliche oder rhetorische Mittel mit Fachbegriff, Zitat und Wirkung (Arbeitsauftrag 3)',
      'Zitate korrekt gekennzeichnet, mit Absatzangabe',
      'Keine eigene Meinung zum Thema, keine Interpretation',
      'Schluss: Ergebnis der Analyse, Einschätzung der Wirkung',
      'Sachlicher Stil, Präsens, Fachbegriffe',
      'Wortanzahl zwischen 540 und 660',
    ],
    formulierungshilfen: [
      { titel: 'Einleitung', beispiele: ['Der Kommentar „…“ von …, erschienen am … in der Tageszeitung …, beschäftigt sich mit …', 'Der Autor vertritt die These, dass …'] },
      { titel: 'Aufbau', beispiele: ['Der Text lässt sich in … Abschnitte gliedern.', 'Im ersten Absatz führt der Autor mit … in das Thema ein.', 'Es folgen drei Argumente, die durch die Aufzählung „Erstens …“ deutlich gegliedert sind.', 'Im vorletzten Absatz greift er einen möglichen Einwand auf und entkräftet ihn.'] },
      { titel: 'Sprache analysieren', beispiele: ['Auffällig ist die Metapher …, mit der …', 'Durch die Anapher … wird … betont.', 'Die rhetorischen Fragen … sollen den Leser …', 'Der Kurzsatz „Es ist falsch.“ wirkt …', 'Damit erreicht der Autor, dass …'] },
    ],
    kriterien: [
      'Herausarbeitung von Intention, Argumentationsstruktur und sprachlicher Gestaltung',
      'Korrekte Bezugnahme auf die Textbeilage: genaue Benennung der Elemente und korrekte Zitierung',
      'Nur Analyse, keine Interpretation und keine persönlichen Geschmacksurteile',
      'Knappe Einleitung mit Basisinformationen (Textsorte, Titel, Autor, Medium, Erscheinungsdatum)',
      'Hauptteil: Analyse formaler, syntaktischer und inhaltlicher Elemente, Stilmittel jeweils mit Beleg und Wirkung',
      'Schluss: Zusammenfassung der Analyse, ggf. belegte Einschätzung der Erfüllung der Textfunktion',
      'Sachlicher, abstrahierender Ausdruck; korrekte Verwendung von Fachbegriffen',
      'Kein von der Prüfungssituation abweichender Kontext',
      'Umfang 540–660 Wörter',
    ],
  },
  {
    id: 'interpretation-koffer',
    textsorte: 'Textinterpretation',
    thema: 'Erwachsenwerden',
    situation: 'Die Kurzgeschichte „Der Koffer“ erzählt von einem Lehrling am Morgen seiner Lehrabschlussprüfung.',
    arbeitsauftraege: [
      'Fasse die Handlung der Kurzgeschichte kurz zusammen.',
      'Analysiere die Erzählweise: Erzählperspektive, Zeitgestaltung und Sprache.',
      'Interpretiere die Kurzgeschichte im Hinblick auf die Bedeutung des Werkzeugkoffers für die Beziehung zwischen Vater und Sohn.',
    ],
    woerter: [540, 660],
    minuten: 120,
    beilage: {
      titel: 'Der Koffer',
      autor: 'Eva Lindauer',
      quelle: 'Kurzgeschichte (2026), eigens für dieses Training verfasst; Autorin erfunden',
      text: `Der Koffer stand neben der Tür, als Jonas um halb sechs in die Küche kam. Grau, verbeult, die Ecken abgeschabt. Er kannte ihn. Er hatte ihn nie aufmachen dürfen.

Der Vater saß am Tisch, die Zeitung vor sich, die er nicht las. Die Kaffeemaschine röchelte.

„Heute also“, sagte der Vater.

„Heute“, sagte Jonas.

Mehr sagten sie nicht. Sie sagten selten mehr. Vor drei Jahren, als Jonas den Lehrvertrag nach Hause gebracht hatte, war das anders gewesen. Da hatte der Vater laut geredet, lauter als sonst. Dass er nicht dreißig Jahre in der Halle gestanden sei, damit sein Sohn auch dort lande. Dass Jonas es besser haben solle. Jonas hatte nicht verstanden, was an seinem Leben schlechter sein sollte. Er hatte den Vertrag trotzdem unterschrieben. Danach war es still geworden zwischen ihnen. Nicht böse still. Nur still.

Jonas trank seinen Kaffee im Stehen. Er dachte an das Prüfstück, an die Passung, an die Toleranz von zwei Hundertstel. Er hatte geübt, wochenlang, an den Abenden in der Lehrwerkstatt. Der Vater hatte nie gefragt, wie es lief.

„Der Bus“, sagte der Vater.

Jonas nickte, nahm die Jacke vom Haken und bückte sich nach seinen Schuhen. Da sah er, dass der Koffer nicht ganz geschlossen war. Ein Spalt, kaum breiter als ein Finger. Er schaute zum Tisch. Der Vater blätterte um.

Jonas öffnete den Deckel. Werkzeug, sorgfältig sortiert, jedes Teil an seinem Platz. Feilen, ein Anreißzirkel, Schraubenschlüssel mit abgegriffenen Griffen. Obenauf, in ein sauberes Tuch gewickelt, lag ein Messschieber. Alt, aber blank geputzt. Daneben ein Zettel, mit Bleistift beschrieben, in der kleinen, schiefen Schrift, die Jonas von den Einkaufslisten kannte.

*Zweimal messen. Einmal schneiden.*

Jonas stand lange so da, den Zettel in der Hand. Er hörte die Kaffeemaschine, die Uhr über dem Kühlschrank, das Rascheln der Zeitung. Er wollte etwas sagen. Er wusste nicht, was.

Dann steckte er den Messschieber in die Innentasche seiner Jacke, faltete den Zettel und schob ihn dazu. Den Koffer schloss er. Diesmal ganz.

Draußen war es noch dunkel. An der Gartentür drehte er sich um. Hinter dem Küchenfenster brannte Licht. Der Vater stand dort, eine Hand am Fensterrahmen, als hätte er nur nach dem Wetter sehen wollen.

Jonas hob die Hand.

Hinter der Scheibe bewegte sich etwas. Vielleicht war es nur die Spiegelung.`,
    },
    steckbrief: [
      { titel: 'Was ist eine Textinterpretation?', text: 'Die **Deutung eines literarischen Textes** (Kurzgeschichte, Gedicht, Romanauszug …) auf der Grundlage einer **Analyse**. Du erklärst, wie Form, Sprache und Inhalt zusammenwirken, und erschließt die Bedeutung – auch mehrere **Bedeutungsebenen** und **Symbole**.' },
      { titel: 'Eckdaten', text: '– Umfang: **540–660 Wörter**\n– situativer Kontext: **kein** abweichender Kontext\n– Schreibhandlungen: **Argumentation**, Deskription, Explikation, Narration, Rekapitulation\n– Bei der Matura enthält **eines der drei Themenpakete immer** eine Textinterpretation.' },
      { titel: 'Aufbau', text: '– **Einleitung:** Textsorte, Titel, Autorin, Erscheinungs- oder Entstehungsjahr, Thema; gern schon eine **Interpretationshypothese** (deine Deutung in einem Satz)\n– **Hauptteil:** kurze Zusammenfassung der Handlung; Analyse der Erzählweise (Erzählperspektive, Zeitgestaltung, Sprache, Aufbau); Deutung: Symbole erklären, Hypothese mit Textstellen belegen\n– **Schluss:** knappe Zusammenfassung der Interpretationsergebnisse' },
      { titel: 'Werkzeug für Kurzgeschichten', text: '– **Merkmale:** unvermittelter Anfang, offenes Ende, Alltagssituation, wenige Figuren, Wendepunkt, knappe Sprache\n– **Erzählperspektive:** Ich-Erzähler, personaler Erzähler (nah an einer Figur), auktorialer Erzähler (allwissend)\n– **Zeitgestaltung:** Zeitraffung, Zeitdehnung, Rückblende\n– **Sprache:** Parataxe (kurze Hauptsätze), Ellipsen, Wiederholungen, Dialog, Symbol, Leitmotiv' },
      { titel: 'Typische Fehler', text: '– nur Inhaltsangabe, keine Deutung\n– Deutung ohne Textbeleg („Ich glaube, der Vater ist traurig.“)\n– Analyse und Deutung stehen unverbunden nebeneinander\n– Handlung im Präteritum statt im Präsens wiedergegeben\n– Zitate nicht gekennzeichnet; Stil der Vorlage übernommen' },
    ],
    checkliste: [
      'Einleitung mit Textsorte, Titel, Autorin, Jahr, Thema und Interpretationshypothese',
      'Handlung knapp im Präsens zusammengefasst (Arbeitsauftrag 1)',
      'Erzählperspektive bestimmt und mit Textstelle belegt (Arbeitsauftrag 2)',
      'Zeitgestaltung erklärt: Rückblende, Zeitdehnung am Wendepunkt (Arbeitsauftrag 2)',
      'Sprache analysiert: kurze Sätze, Wiederholung „still“, Dialog (Arbeitsauftrag 2)',
      'Koffer, Messschieber und Zettel als Symbole gedeutet (Arbeitsauftrag 3)',
      'Offenes Ende gedeutet',
      'Jede Deutung mit Zitat belegt',
      'Schluss: Ergebnisse knapp zusammengefasst',
      'Wortanzahl zwischen 540 und 660',
    ],
    formulierungshilfen: [
      { titel: 'Einleitung', beispiele: ['In der Kurzgeschichte „…“ von …, entstanden …, geht es um …', 'Die Geschichte zeigt, wie …', 'Der Werkzeugkoffer steht dabei für …'] },
      { titel: 'Analysieren', beispiele: ['Erzählt wird aus der Sicht von …, man spricht von einem personalen Erzähler.', 'Durch die Rückblende erfährt der Leser, …', 'Die vielen kurzen Sätze („…“) spiegeln …', 'Die Wiederholung des Wortes „still“ betont …'] },
      { titel: 'Deuten', beispiele: ['Der Messschieber kann als Symbol für … verstanden werden.', 'Dass der Koffer einen Spalt offen steht, deutet darauf hin, dass …', 'Das offene Ende lässt offen, ob …', 'Diese Deutung wird dadurch gestützt, dass …'] },
    ],
    kriterien: [
      'Erschließung der Bedeutung bzw. mehrerer Bedeutungsebenen; Interpretation auf Basis einer Analyse',
      'Einleitung mit Basisinformationen (Textsorte, Titel, Autorin, Entstehungsjahr)',
      'Nachvollziehbare, knappe Zusammenfassung der Handlung',
      'Analyse relevanter formaler, sprachlicher und inhaltlicher Elemente (Erzählperspektive, Zeitgestaltung, Sprache)',
      'Entwicklung und Überprüfung einer Interpretationshypothese; Erkennen und Erklären des Symbolgehalts (Koffer, Messschieber, Zettel, offenes Ende)',
      'Schluss mit knapper Zusammenfassung der Interpretationsergebnisse',
      'Korrekte, einheitliche Fachbegriffe; eigenständiges Vokabular ohne Stilübernahme; Zitate klar gekennzeichnet',
      'Kein von der Prüfungssituation abweichender Kontext',
      'Umfang 540–660 Wörter',
    ],
  },
];
