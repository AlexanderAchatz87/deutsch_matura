import type { Schreibaufgabe } from '../types';
import { WEITERE_AUFGABEN } from './schreibaufgaben-lang';

// Textbeilagen sind eigens für dieses Training verfasst; Zeitung und Autor sind erfunden.

export const SCHREIBAUFGABEN: Schreibaufgabe[] = [
  {
    id: 'leserbrief-handy',
    textsorte: 'Leserbrief',
    thema: 'Smartphone in der Ausbildung',
    situation: 'In der Tageszeitung *Die Landespost* ist der Kommentar „Handy aus, Kopf an!“ von Gerhard Lindner erschienen. Darin fordert er ein Handyverbot für Lehrlinge in Betrieb und Berufsschule. Als Lehrling bist du direkt betroffen und reagierst mit einem Leserbrief, der in der Zeitung veröffentlicht werden soll.',
    arbeitsauftraege: [
      'Gib die Position des Autors kurz wieder.',
      'Setze dich mit zwei seiner Argumente kritisch auseinander.',
      'Appelliere an Betriebe und Berufsschulen, wie ein sinnvoller Umgang mit dem Smartphone in der Ausbildung aussehen könnte.',
    ],
    woerter: [270, 330],
    minuten: 90,
    beilage: {
      titel: 'Handy aus, Kopf an!',
      untertitel: 'Warum Lehrlinge ihr Smartphone in Werkstatt und Berufsschule abgeben sollten',
      autor: 'Gerhard Lindner',
      quelle: 'Kommentar in: Die Landespost (fiktive Tageszeitung), 9. Dezember 2026',
      text: `Wer heute durch eine Lehrwerkstatt geht, sieht ein vertrautes Bild: Kaum ist die Maschine eingerichtet, wandert der Blick aufs Display. Eine kurze Nachricht hier, ein Video dort – und schon ist die Konzentration dahin. Ich meine: Es reicht. Lehrlinge unter 18 Jahren sollten ihr Smartphone zu Arbeitsbeginn abgeben, im Betrieb ebenso wie in der Berufsschule, und zwar auch in den Pausen.

Das wichtigste Argument ist die Sicherheit. An einer Drehbank oder einer Fräsmaschine genügt ein Moment der Unaufmerksamkeit, und es passiert ein Unfall. Jeder Sicherheitsbeauftragte kann davon erzählen. Wer an der Maschine steht, hat ein Display vor den Augen schlicht nichts verloren.

Zweitens leidet das Lernen. Wer ständig unterbrochen wird, braucht lange, um wieder in eine Aufgabe hineinzufinden. In der Berufsschule sitzen junge Menschen vor ihren Unterlagen und denken an ihr nächstes Posting. Dass die Leistungen in Mathematik und Deutsch nicht besser werden, wundert mich nicht.

Drittens fehlt die echte Pause. Statt miteinander zu reden, starren in der Jausenpause alle auf ihre Bildschirme. Gerade in einer Ausbildung lernt man aber viel von den älteren Kollegen – im Gespräch beim Kaffee, nicht im Gruppenchat.

Natürlich höre ich schon den Einwand, das Handy sei heute ein wichtiges Arbeitsgerät. Dafür gibt es Firmenhandys und Tablets, die der Betrieb kontrollieren kann. Und überhaupt: Frühere Generationen haben ihre Lehre auch ohne Smartphone abgeschlossen, und aus ihnen sind hervorragende Fachkräfte geworden.

Betriebe und Schulen müssen jetzt handeln. Ein klares Verbot schafft klare Regeln und schützt die Jugendlichen vor sich selbst. Wer das als Bevormundung empfindet, sollte bedenken: Auch die Gurtpflicht im Auto war einmal heftig umstritten. Heute stellt sie niemand mehr infrage.`,
    },
    steckbrief: [
      { titel: 'Was ist ein Leserbrief?', text: 'Eine kompakte Darstellung deiner persönlichen Meinung in einem (Print-)Medium – als Reaktion auf einen veröffentlichten Text. Du kannst **zustimmen, widersprechen, ergänzen oder korrigieren**.' },
      { titel: 'Eckdaten', text: '– Umfang: **270–330 Wörter**\n– Kontext: erforderlich (du schreibst als Lehrling an eine Zeitung)\n– Ein Briefkopf ist bei der Matura **nicht** nötig – er kostet nur Wörter.\n– Abgrenzung: Ein offener Brief richtet sich an die breite Öffentlichkeit, ein Leserbrief an ein Medium und seine Leserschaft.' },
      { titel: 'Aufbau', text: '– **Einstieg:** Anrede; Anlass nennen und Bezug herstellen: Textsorte, Titel, Autor, Medium, Datum\n– **Hauptteil:** eigene Position (Zustimmung, Ablehnung, Ergänzung, Widerspruch), schlüssige Gedankenführung, direkte Adressierung (Redaktion, Verfasser, Leserschaft)\n– **Schluss:** Appell, Bewertung, Fazit oder Ausblick; Bezug zum Anlass wahren; Schlussformel mit Name' },
      { titel: 'Sprache und Stil', text: 'Inhalt verdichten. Stil von **sachlich bis polemisch** möglich – aber **keine Beschimpfungen oder Beleidigungen**.' },
      { titel: 'Typische Fehler', text: '– Anrede oder Schlussformel fehlt\n– Bezug zum Artikel ungenau (Titel, Autor, Medium, Datum fehlen)\n– Artikel nacherzählt statt darauf reagiert\n– beleidigend oder nur emotional\n– kein Appell oder Fazit am Ende' },
    ],
    checkliste: [
      'Anrede mit Komma, danach klein weiter',
      'Bezug: Textsorte, Titel, Autor, Medium und Datum genannt',
      'Position des Autors kurz und richtig wiedergegeben (Arbeitsauftrag 1)',
      'Zwei Argumente des Autors kritisch geprüft – nicht nur nacherzählt (Arbeitsauftrag 2)',
      'Eigene Argumente mit Begründung und Beispiel aus Betrieb oder Berufsschule',
      'Appell an Betriebe und Berufsschulen am Schluss (Arbeitsauftrag 3)',
      'Schlussformel mit Name',
      'Absätze sinnvoll gesetzt, Verknüpfungen zwischen den Gedanken',
      'Sachlich bis pointiert – keine Beleidigungen, keine Umgangssprache',
      'Wortanzahl zwischen 270 und 330',
      'Kommas geprüft: Nebensätze, Einschübe, um … zu, kein Komma vor „und“ in Aufzählungen',
      'Grundzeit Präsens eingehalten; das/dass geprüft',
    ],
    formulierungshilfen: [
      { titel: 'Einstieg und Bezug', beispiele: ['Sehr geehrte Redaktion,', 'mit großem Interesse habe ich den Kommentar „…“ von … gelesen, der am … in der … erschienen ist.', 'Als Lehrling im dritten Lehrjahr bin ich von diesem Thema direkt betroffen.'] },
      { titel: 'Position wiedergeben', beispiele: ['Der Autor fordert, dass …', 'Er begründet dies vor allem damit, dass …', 'Seiner Ansicht nach sei …'] },
      { titel: 'Argumentieren', beispiele: ['Dem kann ich nur teilweise zustimmen.', 'Dafür spricht, dass …', 'Allerdings übersieht der Autor, dass …', 'Zwar …, dennoch …', 'Ein Beispiel aus meinem Lehrbetrieb zeigt …'] },
      { titel: 'Appell und Schluss', beispiele: ['Ich appelliere daher an alle Betriebe, …', 'Statt eines Verbots braucht es …', 'Daraus folgt, dass …', 'Mit freundlichen Grüßen'] },
    ],
    kriterien: [
      'Anrede und Schlussformel mit Name vorhanden; kein Briefkopf nötig',
      'Bezug auf den Anlass: Textsorte, Titel, Autor, Medium, Datum',
      'Klare eigene Position (Zustimmung, Ablehnung, Ergänzung oder Widerspruch)',
      'Reaktion auf die Textbeilage statt bloßer Nacherzählung',
      'Schlüssige Gedankenführung mit Begründungen und Beispielen',
      'Direkte Adressierung (Redaktion, Verfasser, Leserschaft)',
      'Schluss mit Appell, Bewertung, Fazit oder Ausblick',
      'Stil sachlich bis polemisch, aber ohne Beschimpfungen oder Beleidigungen',
      'Umfang 270–330 Wörter',
    ],
  },
  {
    id: 'zusammenfassung-ki',
    textsorte: 'Zusammenfassung',
    thema: 'Künstliche Intelligenz in der Lehrwerkstatt',
    situation: 'Für die Lehrlingszeitung deines Betriebs sollst du einen Bericht aus der Fachzeitschrift *Technik & Beruf* zusammenfassen. Die anderen Lehrlinge sollen so erfahren, wie künstliche Intelligenz die Ausbildung verändert – ohne den ganzen Bericht lesen zu müssen.',
    arbeitsauftraege: [
      'Gib wieder, wie der im Bericht vorgestellte Betrieb künstliche Intelligenz in der Ausbildung einsetzt.',
      'Fasse die Vorteile und die Bedenken zusammen, die im Bericht genannt werden.',
      'Gib die Einschätzung der Expertin zur Zukunft der Lehrberufe wieder.',
    ],
    woerter: [270, 330],
    minuten: 75,
    beilage: {
      titel: 'Wenn die Maschine mitdenkt',
      untertitel: 'Wie künstliche Intelligenz die Lehre im Maschinenbau verändert',
      autor: 'Sabine Kreuzer',
      quelle: 'Bericht in: Technik & Beruf (fiktive Fachzeitschrift), Ausgabe 11/2026',
      text: `In der Lehrwerkstatt der Firma Brunner Präzisionstechnik ist es überraschend leise. Statt mit dem Messschieber stehen die Lehrlinge vor einem Bildschirm, auf dem ein frisch gefrästes Werkstück aus allen Richtungen zu sehen ist. Eine Kamera hat es fotografiert, ein Programm mit künstlicher Intelligenz vergleicht es in Sekunden mit der Zeichnung. Rot markiert sind die Stellen, an denen das Maß nicht stimmt.

Seit einem Jahr setzt der mittelständische Betrieb, der in seiner Region rund 40 Lehrlinge ausbildet, auf diese Technik. „Früher haben unsere Lehrlinge oft erst am nächsten Tag erfahren, was schiefgelaufen ist“, erklärt Ausbildungsleiter Thomas Huber. „Heute sehen sie den Fehler sofort und können gleich überlegen, woran es lag.“ Nach Angaben des Unternehmens ist der Ausschuss in der Lehrwerkstatt seither deutlich gesunken. Zusätzlich nutzt der Betrieb einen digitalen Assistenten, der Fragen zu Werkstoffen, Schnittdaten oder Sicherheitsvorschriften beantwortet – auch dann, wenn gerade kein Ausbildner Zeit hat.

Die Lehrlinge selbst sind großteils begeistert. Der 17-jährige Elias, der im zweiten Lehrjahr ist, schätzt vor allem die schnelle Rückmeldung: „Ich lerne mehr, weil ich meine Fehler sofort verstehe.“ Seine Kollegin Lea sieht einen weiteren Vorteil: Wer im Umgang mit solchen Systemen geübt sei, habe später bessere Chancen am Arbeitsmarkt.

Doch es gibt auch Bedenken. Ältere Fachkräfte im Betrieb befürchten, dass grundlegende Fertigkeiten verloren gehen. Wer sich nur auf die Kamera verlasse, lerne nicht mehr, ein Werkstück selbst sauber zu vermessen. Der Betriebsrat weist außerdem darauf hin, dass die Systeme große Mengen an Daten sammeln, und fordert klare Regeln, wer diese Daten sehen darf. Ausbildungsleiter Huber nimmt die Einwände ernst: Im ersten Lehrjahr wird bei Brunner deshalb weiterhin ausschließlich von Hand gemessen.

Auch die Berufsschulen reagieren. In einem Pilotprojekt wird erprobt, wie der Umgang mit künstlicher Intelligenz in den Unterricht eingebaut werden kann. Dabei geht es nicht nur um die Bedienung, sondern auch darum, die Ergebnisse kritisch zu prüfen.

Die Bildungsforscherin Dr. Martina Leitgeb, die sich seit Jahren mit der Zukunft der Lehrberufe beschäftigt, hält die Entwicklung für unumkehrbar. Künstliche Intelligenz werde Fachkräfte nicht ersetzen, aber ihre Aufgaben verändern. Gefragt seien künftig Menschen, die Maschinen verstehen, Fehler erkennen und Verantwortung übernehmen. „Das Handwerk verschwindet nicht – es wird anspruchsvoller“, sagt Leitgeb. Entscheidend sei, dass Betriebe und Schulen die Grundlagen nicht vernachlässigen. Nur wer wisse, wie ein Maß zustande kommt, könne beurteilen, ob die Maschine richtig liegt.`,
    },
    steckbrief: [
      { titel: 'Was ist eine Zusammenfassung?', text: 'Die **Komprimierung** einer oder mehrerer Textbeilagen: Du gibst die relevanten Informationen und die logisch-sachliche Struktur wieder – **unter den Gesichtspunkten, die die Aufgabenstellung vorgibt**. Du bewertest **nie** und nimmst nicht Stellung.' },
      { titel: 'Eckdaten', text: '– Umfang: **270–330 Wörter**\n– Kontext: erforderlich (hier: Lehrlingszeitung)\n– Schreibhandlungen: beschreiben, erzählen, wiedergeben' },
      { titel: 'Aufbau', text: '– **Einleitung:** Basisinformationen – Titel, Autorin, Textsorte, Medium, Datum bzw. Ausgabe und Thema in ein bis zwei Sätzen\n– **Hauptteil:** die Kernaussagen, gegliedert nach den Arbeitsaufträgen – nicht Absatz für Absatz nacherzählen\n– **Schluss:** kurzer Abschluss (z. B. die zentrale Aussage) – ohne eigene Meinung' },
      { titel: 'Sprache', text: '– **Präsens**\n– eigene Worte, keine abgeschriebenen Sätze\n– Aussagen von Personen in **indirekter Rede** (Konjunktiv I): *Huber erklärt, die Lehrlinge sähen ihre Fehler sofort.*\n– abwechslungsreiche Redeeinleitungen: betont, erklärt, weist darauf hin, befürchtet, fordert' },
      { titel: 'Typische Fehler', text: '– eigene Wertung („leider“, „zum Glück“, „interessant“)\n– zu nah am Originaltext, abgeschrieben\n– Details statt Kernaussagen\n– Basisinformationen in der Einleitung fehlen\n– nur nacherzählt („dann … danach …“)\n– immer nur „sagt“ als Redeeinleitung\n– Wortzahl unter 270 oder über 330' },
    ],
    checkliste: [
      'Einleitung mit Titel, Autorin, Textsorte, Medium, Ausgabe und Thema',
      'Einsatz der KI im Betrieb wiedergegeben (Arbeitsauftrag 1)',
      'Vorteile und Bedenken zusammengefasst (Arbeitsauftrag 2)',
      'Einschätzung der Expertin wiedergegeben (Arbeitsauftrag 3)',
      'Nach Arbeitsaufträgen gegliedert, nicht Absatz für Absatz nacherzählt',
      'Keine eigene Meinung, keine wertenden Wörter',
      'Durchgehend Präsens, Redewiedergabe im Konjunktiv I ohne Anführungszeichen',
      'Eigene Formulierungen, abwechslungsreiche Redeeinleitungen',
      'Wortanzahl zwischen 270 und 330',
      'Jedes dass geprüft, Nominalisierungen großgeschrieben, Fachwörter nachgeschlagen',
    ],
    formulierungshilfen: [
      { titel: 'Einleitung', beispiele: ['Im Bericht „…“, der in der Ausgabe … der Fachzeitschrift … erschienen ist, beschreibt … , wie …', 'Thema des Berichts ist …'] },
      { titel: 'Redewiedergabe', beispiele: ['Der Ausbildungsleiter erklärt, dass …', 'Laut der Expertin sei …', 'Ein Lehrling betont, er lerne …', 'Der Betriebsrat weist darauf hin, dass …', 'Ältere Fachkräfte befürchten, …'] },
      { titel: 'Gliedern und verbinden', beispiele: ['Zunächst … / Darüber hinaus … / Dem stehen jedoch Bedenken gegenüber: …', 'Als Vorteil wird genannt, dass …', 'Abschließend …'] },
    ],
    kriterien: [
      'Einleitung mit Basisinformationen: Titel, Autorin, Textsorte, Medium, Datum bzw. Ausgabe, Thema',
      'Relevante Informationen unter den in der Aufgabenstellung genannten Gesichtspunkten wiedergegeben',
      'Logisch-sachliche Struktur des Ausgangstextes erkennbar, nach Arbeitsaufträgen gegliedert statt nacherzählt',
      'Keine Bewertung, keine eigene Stellungnahme, keine wertenden Wörter',
      'Präsens als Grundzeit; Redewiedergabe in indirekter Rede (Konjunktiv I), ohne Anführungszeichen',
      'Eigenständige Formulierungen statt Übernahmen aus der Textbeilage; abwechslungsreiche Redeeinleitungen',
      'Umfang 270–330 Wörter',
    ],
  },
  ...WEITERE_AUFGABEN,
];

export const schreibaufgabe = (id: string) => SCHREIBAUFGABEN.find((a) => a.id === id);
