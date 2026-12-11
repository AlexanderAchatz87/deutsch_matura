import { TabelleAnzeige } from './aufgaben/Aufgaben';
import { STUFEN } from '../lib/prompt';

export function Matura() {
  return (
    <div className="seite schmal">
      <p className="ueberzeile">Matura-Info</p>
      <h1>Die schriftliche Deutsch-Matura</h1>
      <p className="einleitung">Das Wichtigste zur standardisierten Reife- und Diplomprüfung (SRDP) in Deutsch – nach den Vorgaben auf matura.gv.at.</p>

      <h2>Ablauf</h2>
      <TabelleAnzeige t={{
        kopf: ['', ''],
        zeilen: [
          ['Arbeitszeit', '**300 Minuten** (5 Stunden)'],
          ['Auswahl', '**3 Themenpakete** mit einem gemeinsamen Thema – du wählst **eines** und bearbeitest dessen **2 Aufgaben**. Aufgaben aus verschiedenen Paketen darfst du nicht mischen.'],
          ['Textinterpretation', 'Eines der drei Pakete enthält immer eine Textinterpretation.'],
          ['Umfang', 'zusammen rund **900 Wörter** (±10 %); bei jeder Aufgabe steht die verlangte Wortanzahl, z. B. 270–330'],
          ['Textbeilagen', 'je Paket höchstens rund 2000 Wörter, auch Grafiken oder Tabellen möglich'],
          ['Hilfsmittel', '(elektronisches) **Wörterbuch** erlaubt, keine Lexika'],
          ['Gewichtung', 'beide Aufgaben zählen gleich viel'],
        ],
      }} />

      <h2>Beurteilung</h2>
      <p>Jeder Text wird in vier Dimensionen beurteilt:</p>
      <TabelleAnzeige t={{
        kopf: ['Dimension', 'Worum es geht'],
        zeilen: [
          ['**Inhalt**', 'Schreibhandlungen der Textsorte, alle Arbeitsaufträge erfüllt, Textbeilage erfasst, sachlich richtig, Qualität der Auseinandersetzung'],
          ['**Textstruktur**', 'roter Faden (Kohärenz), Bezug zur Textbeilage, Verknüpfungen (Kohäsionsmittel), Absätze'],
          ['**Stil und Ausdruck**', 'passend zu Situation und Textsorte, treffende und abwechslungsreiche Wortwahl, Satzbau, eigene Formulierungen'],
          ['**Normative Sprachrichtigkeit**', 'Rechtschreibung, Zeichensetzung, Grammatik'],
        ],
      }} />
      <p>Inhalt und Textstruktur bilden je Text einen eigenen Kompetenzbereich (K1 für Text 1, K2 für Text 2). Stil/Ausdruck und Sprachrichtigkeit beider Texte bilden zusammen K3 – hier kann ein Text den anderen ausgleichen.</p>
      <TabelleAnzeige t={{
        kopf: ['Stufe im Raster', 'entspricht etwa'],
        zeilen: [...STUFEN].reverse().map((s) => [s.kurz, `${s.note}`]),
      }} />
      <div className="kasten achtung">
        <strong>Positiv nur, wenn …</strong> jede Dimension mindestens „das Wesentliche überwiegend erfüllt“ erreicht. „Nicht erfüllt“ heißt z. B.: Thema verfehlt, Arbeitsaufträge ignoriert, keine erkennbare Struktur, kein Bezug zur Beilage oder großteils abgeschrieben.
      </div>

      <h2>Die Textsorten</h2>
      <TabelleAnzeige t={{
        kopf: ['Textsorte', 'Umfang (Wörter)', 'Kontext'],
        zeilen: [
          ['Zusammenfassung', '270–330', 'erforderlich'],
          ['Leserbrief', '270–330', 'erforderlich'],
          ['Kommentar', '270–330, 405–495 oder 540–660', 'erforderlich'],
          ['Meinungsrede', '405–495 oder 540–660', 'erforderlich'],
          ['Erörterung', '405–495 oder 540–660', 'kein abweichender Kontext'],
          ['Textanalyse', '405–495 oder 540–660', 'kein abweichender Kontext'],
          ['Textinterpretation', '540–660', 'kein abweichender Kontext'],
        ],
      }} />
      <p className="hinweis-text">Quelle: Textsortenkatalog zur SRDP in der Unterrichtssprache (Stand September 2020).</p>

      <h2>Zeitplan pro Text</h2>
      <p>Ca. 30–40 Minuten lesen und planen, ca. 90 Minuten schreiben, ca. 15–20 Minuten überarbeiten. Plane am Ende Zeit fürs Wörterbuch und für die Kontrolle der Zeichensetzung ein.</p>

      <h2>Offizielle Quellen</h2>
      <ul>
        <li><a href="https://www.matura.gv.at/srdp/unterrichtssprache" target="_blank" rel="noreferrer">matura.gv.at – SRDP Unterrichtssprache</a> (Prüfungsformat, Beispielaufgaben)</li>
        <li><a href="https://www.matura.gv.at/downloads/download/Beurteilungsdokumente%20SRDP%20Unterrichtssprache" target="_blank" rel="noreferrer">Beurteilungsdokumente</a> (Beurteilungsraster, Korrektur- und Beurteilungsanleitung)</li>
      </ul>
    </div>
  );
}
