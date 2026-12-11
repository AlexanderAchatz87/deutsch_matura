import type { Schreibaufgabe } from '../types';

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
];

export const schreibaufgabe = (id: string) => SCHREIBAUFGABEN.find((a) => a.id === id);
