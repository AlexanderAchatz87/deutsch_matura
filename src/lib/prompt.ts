import type { Schreibaufgabe } from '../types';

/** Die fünf Stufen des SRDP-Beurteilungsrasters (gültig ab 2022/23) mit Notenentsprechung. */
export const STUFEN = [
  { kurz: 'nicht erfüllt', note: 5 },
  { kurz: 'das Wesentliche überwiegend erfüllt', note: 4 },
  { kurz: 'das Wesentliche zur Gänze erfüllt', note: 3 },
  { kurz: 'über das Wesentliche hinausgehend erfüllt', note: 2 },
  { kurz: 'weit über das Wesentliche hinausgehend erfüllt', note: 1 },
] as const;

export const DIMENSIONEN = ['Inhalt', 'Textstruktur', 'Stil und Ausdruck', 'Normative Sprachrichtigkeit'] as const;

export const NOTEN = ['', 'Sehr gut', 'Gut', 'Befriedigend', 'Genügend', 'Nicht genügend'];

const RASTER = `## Beurteilungsraster (SRDP Unterrichtssprache, gültig ab Schuljahr 2022/23)
Jede Dimension wird einer von fünf Stufen zugeordnet:
0 = nicht erfüllt · 1 = das Wesentliche überwiegend erfüllt · 2 = das Wesentliche zur Gänze erfüllt · 3 = über das Wesentliche hinausgehend erfüllt · 4 = weit über das Wesentliche hinausgehend erfüllt.
Beschreibungen für die Stufen 1 / 2 / 3 / 4:

### Inhalt (Aufgabenerfüllung aus inhaltlicher Sicht)
- Schreibhandlung(en) im Sinne der geforderten Textsorte: überwiegend / weitgehend / durchgehend / umfassend realisiert
- Arbeitsaufträge: überwiegend erfüllt / weitgehend erfüllt / alle erfüllt / alle umfassend erfüllt
- Textbeilage im Sinne der Arbeitsaufträge: überwiegend / weitgehend / vollständig / vollständig erfasst
- sachlich: überwiegend richtig / weitgehend richtig / richtig / durchgehend richtig
- Qualität der inhaltlichen Auseinandersetzung: oberflächlich, wenig treffsicher, reproduzierend / ansatzweise komplex, weitgehend treffsicher, Ansätze zur Eigenständigkeit / komplex, treffsicher, merklich eigenständig / in hohem Maße komplex, treffsicher, eigenständig, gegebenenfalls ideenreich

### Textstruktur (Aufgabenerfüllung aus textstruktureller Sicht)
- Kohärenz: Text gedanklich und formal überwiegend / weitgehend der Textsorte angemessen strukturiert / durchgehend angemessen und klar strukturiert / durchgehend angemessen, klar, zielgerichtet und gegebenenfalls eigenständig strukturiert
- Bezugnahme auf die Textbeilage im Sinne der Textsorte: überwiegend erkennbar / realisiert / gelungene Verknüpfung / besonders gelungene Verknüpfung
- Einsatz passender Kohäsionsmittel: überwiegend erkennbar / weitgehend erkennbar / nahezu durchgehend / durchgehend

### Stil und Ausdruck
- schreibhandlungs- und situationsadäquate Sprachverwendung: überwiegend / weitgehend / nahezu durchgehend / durchgehend
- Ausdrucksweise und Wortwahl: überwiegend angemessen und semantisch korrekt, geringe Varianz / weitgehend angemessen, variantenreich / durchgehend angemessen, präzise und variantenreich / besonders präzise, differenziert und variantenreich
- Satzstrukturen: überwiegend gut verständlich bzw. wenig variierend / weitgehend gut verständlich und variantenreich / durchgehend variantenreich und komplex bzw. der Textsorte angemessen / besonders variantenreich und komplex bzw. der Textsorte angemessen
- Formulierungen: viele an die Textbeilage angelehnt oder wörtlich übernommen / weitgehend eigenständig / nahezu durchgehend eigenständig / durchgehend eigenständig

### Normative Sprachrichtigkeit
- Orthografie, Zeichensetzung, Grammatik: jeweils überwiegend richtige Anwendung der Regeln / weitgehend richtige Anwendung / richtige Anwendung, wenige Fehler / (nahezu) fehlerfrei

### Wann ist eine Dimension „nicht erfüllt“ (Stufe 0)?
- Inhalt: Themenverfehlung, Arbeitsaufträge großteils ignoriert, Schreibhandlung nicht realisiert oder Textbeilage nicht erfasst
- Textstruktur: keine erkennbare Struktur oder kein Bezug zur Textbeilage
- Stil und Ausdruck: Ausdruck macht den Text über weite Strecken unverständlich oder der Text ist großteils abgeschrieben
- Sprachrichtigkeit: die Regeln werden überwiegend nicht richtig angewendet

### Fehlerkategorien
- R = Rechtschreibung: alles, was das amtliche Regelwerk regelt, auch das/dass, den/denn, Groß- und Kleinschreibung, Getrennt- und Zusammenschreibung
- Z = Zeichensetzung
- G = Grammatik: Flexion, Tempus und Modus (z. B. Zeitenwechsel, Konjunktiv), Kongruenz, Rektion von Präpositionen (z. B. „aus *den Haus“), Konjunktionen, Satzbau- und Konstruktionsbrüche
- A = Ausdruck: Wortverwechslungen, falsche Redewendungen (z. B. „*ein springender Punkt dabei ist“), falsche Kollokationen (z. B. „Zähne *waschen“), unpassende Präpositionen (z. B. „Folgen *auf das Klima“), Umgangssprache, Wortwiederholungen

### Notenlogik
- Stufe 4 ≈ Sehr gut, 3 ≈ Gut, 2 ≈ Befriedigend, 1 ≈ Genügend, 0 = Nicht genügend.
- Bei der Matura bilden Inhalt + Textstruktur eines Textes den Kompetenzbereich K1 (bzw. K2 für den zweiten Text), Stil und Ausdruck + Sprachrichtigkeit beider Texte den Bereich K3.
- Eine positive Beurteilung setzt voraus, dass jede Dimension mindestens Stufe 1 erreicht.`;

export interface PromptOptionen { text?: string; foto: boolean; pruefungsmodus: boolean; minuten?: number }

/** Baut den Bewertungs-Prompt, den man in ein eigenes KI-Tool kopiert. */
export function kiPrompt(a: Schreibaufgabe, o: PromptOptionen): string {
  const [min, max] = a.woerter;
  const teile: string[] = [];
  teile.push(`# Rolle
Du bist ein erfahrener Prüfer für die schriftliche Reife- und Diplomprüfung (SRDP) Deutsch in Österreich. Du beurteilst meinen Übungstext streng nach dem offiziellen Beurteilungsraster und gibst mir danach konkretes, ermutigendes Feedback, mit dem ich mich bis zur Matura verbessern kann. Sprich mich mit „du“ an. Ich mache eine Lehre mit Matura und schreibe die Matura im Mai mit der Hand.`);

  teile.push(`# Aufgabenstellung
Textsorte: ${a.textsorte}
Thema: ${a.thema}
Situation: ${a.situation.replace(/\*/g, '')}
Arbeitsaufträge:
${a.arbeitsauftraege.map((x) => '- ' + x).join('\n')}
Umfang: ${min}–${max} Wörter${o.pruefungsmodus ? `\nBedingungen: Ich habe den Text im Prüfungsmodus geschrieben (${o.minuten ?? a.minuten} Minuten, ohne Hilfen).` : ''}`);

  teile.push(`# Textbeilage
„${a.beilage.titel}“${a.beilage.untertitel ? ' – ' + a.beilage.untertitel : ''}
${a.beilage.autor ? 'Von ' + a.beilage.autor + '. ' : ''}${a.beilage.quelle}

${a.beilage.text}`);

  teile.push(`# Kriterien der Textsorte ${a.textsorte} (Textsortenkatalog zur SRDP)
${a.kriterien.map((x) => '- ' + x).join('\n')}`);

  teile.push(RASTER);

  teile.push(`# Wichtige Regeln für deine Beurteilung
- Norm ist das österreichische Standarddeutsch (Österreichisches Wörterbuch). Austriazismen wie „Jänner“, „heuer“, „Matura“, „Rufzeichen“ oder „ist gesessen“ sind KEINE Fehler. Varianten, die das amtliche Regelwerk erlaubt (z. B. freigestellte Kommas), sind ebenfalls keine Fehler.
- Zähle die Wörter selbst. Liegt der Text deutlich außerhalb von ${min}–${max} Wörtern (mehr als 10 % Abweichung), weise darauf hin und berücksichtige es bei Inhalt und Textstruktur.
- Liste ALLE Sprachfehler auf. Bei sehr vielen Fehlern nenne die 25 wichtigsten und beschreibe, welche Fehler sich häufen.
- Schreibe meinen Text NICHT komplett neu. Formuliere höchstens einzelne Sätze als Beispiel um.
- Sei ehrlich: Eine zu gute Bewertung hilft mir bei der Matura nicht.`);

  teile.push(`# So soll deine Antwort aufgebaut sein
1. **Wortanzahl** (von dir gezählt) und kurze Einordnung
2. **Gesamteindruck** in 2–3 Sätzen
3. **Tabelle** mit den vier Dimensionen (Inhalt, Textstruktur, Stil und Ausdruck, Normative Sprachrichtigkeit): Stufe 0–4 mit Bezeichnung und Begründung mit Textbelegen; gehe beim Inhalt auf jeden Arbeitsauftrag einzeln ein
4. **Fehlerliste**, gruppiert nach R, Z, G, A: Zitat aus meinem Text → Korrektur → Regel in einem Satz
5. **Das ist dir gelungen:** 2–3 konkrete Stärken
6. **So wird dein Text besser:** 3 konkrete Tipps, jeweils mit einem umformulierten Beispielsatz aus meinem Text
7. **Note:** Note für Inhalt + Textstruktur (K1), Note für Stil + Sprachrichtigkeit (K3) und eine Gesamtnote 1–5 als Orientierung, mit kurzer Begründung
8. **Nächster Trainingsschritt:** Welche Regel oder Übung soll ich als Nächstes üben?
9. Ganz am Ende genau EINE Zeile in diesem Format (für meine Lern-App):
ERGEBNIS: Inhalt=<0-4>; Textstruktur=<0-4>; Stil=<0-4>; Sprachrichtigkeit=<0-4>; Note=<1-5>; Woerter=<Zahl>`);

  if (o.foto) {
    teile.push(`# Mein Text
Ich lade ein Foto meines handschriftlichen Textes hoch. Gehe so vor:
1. Transkribiere den Text zuerst WORTGETREU – mit allen Fehlern, nichts verbessern. Markiere Stellen, die du nicht sicher lesen kannst, mit [unleserlich?] und werte sie nicht als Fehler.
2. Zeige mir die Transkription.
3. Beurteile danach den Text wie oben beschrieben. Gib mir zusätzlich einen kurzen Hinweis zur Lesbarkeit meiner Handschrift, falls nötig.`);
  } else {
    teile.push(`# Mein Text
"""
${(o.text ?? '').trim()}
"""`);
  }
  return teile.join('\n\n');
}

/** Liest die ERGEBNIS-Zeile aus der KI-Antwort. */
export function ergebnisLesen(antwort: string): { stufen: [number, number, number, number]; note: number; woerter?: number } | null {
  const zeile = antwort.split('\n').reverse().find((z) => /ERGEBNIS\s*:/i.test(z));
  if (!zeile) return null;
  const wert = (name: string) => {
    const m = zeile.match(new RegExp(name + '\\s*=\\s*(\\d+)', 'i'));
    return m ? Number(m[1]) : NaN;
  };
  const stufen = [wert('Inhalt'), wert('Textstruktur'), wert('Stil'), wert('Sprachrichtigkeit')] as [number, number, number, number];
  const note = wert('Note');
  if (stufen.some((s) => !(s >= 0 && s <= 4)) || !(note >= 1 && note <= 5)) return null;
  const w = wert('Woerter');
  return { stufen, note, woerter: Number.isFinite(w) ? w : undefined };
}
