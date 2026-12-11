# Deutsch-Matura – Training

E-Learning zur Vorbereitung auf die schriftliche Deutsch-Matura (SRDP) für den Kurs „Lehre mit Matura“.
Ergänzt den Präsenzunterricht: Die Teilnehmer wiederholen und üben die Kursinhalte selbstständig – auch während der Berufsschulzeit.

**Stand:** Kapitel „Rechtschreibung“, „Grammatik“, „Zeichensetzung“ und „Textsorten“; Schreibwerkstatt mit allen 7 Matura-Textsorten.

## Funktionen

- **Kapitel** mit sechs Schritten: Regeln → Üben → Training (z. B. Komma- oder Schreib-Training) → Textkorrektur → Schreiben → Kapiteltest
- **Aufgabentypen:** Kommas setzen (antippen), Fehler finden, Lückentext, Single/Multiple Choice, Zuordnen, Kategorien, Reihenfolge
- **Schreibwerkstatt** im SRDP-Format (Situation, Arbeitsaufträge, Textbeilage, Wortanzahl) mit Wortzähler, Checkliste, Steckbrief und Formulierungshilfen
- **Prüfungsmodus** mit Timer (Kapiteltest und Schreibaufgabe; Hilfen ausgeblendet)
- **KI-Feedback ohne Server:** Die App erzeugt einen Bewertungsauftrag mit Aufgabe, Textbeilage, Textsortenkriterien und dem offiziellen SRDP-Beurteilungsraster. Die Lernenden kopieren ihn in ihr eigenes KI-Tool – getippt oder als Foto des handschriftlichen Textes. Die Antwort endet mit einer `ERGEBNIS:`-Zeile, die in die App übernommen wird (Stufen je Dimension + Note).
- **Gamification:** XP, Lernserie (Tage), Abzeichen pro Kapitel und für besondere Leistungen
- Lernstand nur im Browser (`localStorage`), kein Login, keine Datenübertragung
- Direktlinks, z. B. `#/kapitel/rechtschreibung/training` oder `#/schreiben/leserbrief-handy`

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # Typprüfung + Build nach dist/
```

## Veröffentlichung (GitHub Pages)

Der Workflow `.github/workflows/pages.yml` baut und veröffentlicht bei jedem Push auf `main`.
Einmalig nötig: im Repository unter **Settings → Pages → Build and deployment → Source** „GitHub Actions“ wählen.

## Struktur

| Pfad | Inhalt |
|---|---|
| `src/content/kurs.ts` | die 8 Themenbereiche |
| `src/content/rechtschreibung.ts` | Kapitel Rechtschreibung |
| `src/content/grammatik.ts` | Kapitel Grammatik (Zeiten, Konjunktiv, Fälle, Kongruenz, Satzbau) |
| `src/content/zeichensetzung.ts` | Kapitel Zeichensetzung |
| `src/content/textsorten.ts` | Kapitel Textsorten (alle 7 SRDP-Textsorten, Stilmittel, Zitieren) |
| `src/content/schreibaufgaben.ts` | Schreibaufgaben mit eigenen (fiktiven) Textbeilagen |
| `src/content/schreibaufgaben-lang.ts` | Kommentar, Meinungsrede, Erörterung, Textanalyse, Textinterpretation |
| `src/lib/prompt.ts` | Bewertungsauftrag für die KI (SRDP-Raster) und Auslesen der ERGEBNIS-Zeile |
| `src/lib/fortschritt.tsx` | Lernstand, XP, Serie, Abzeichen |
| `src/components/` | Oberfläche (Kapitel, Werkstatt, Aufgaben) |

### Inhalte schreiben

- Ein Kapitel = eine Datei in `src/content/` (Regeln, Übungen, Training, Korrekturtexte, Test), eingetragen in `kurs.ts`
- Komma-Sätze: richtig geschriebener Satz; `,` = Pflichtkomma, `(,)` = freigestellt
- Fehlertexte: `{falsch|richtig|Erklärung}` an der Fehlerstelle
- Lückentexte: `[richtig|falsch|falsch]` – die erste Option ist richtig, eine leere Option bedeutet „kein Zeichen“
- Textaufgaben mit `exakt: true`: Groß- und Kleinschreibung zählt

## Quellen

- [matura.gv.at – SRDP Unterrichtssprache](https://www.matura.gv.at/srdp/unterrichtssprache)
- Beurteilungsraster SRDP Unterrichtssprache (gültig ab 2022/23), Korrektur- und Beurteilungsanleitung
- Textsortenkatalog zur SRDP in der Unterrichtssprache (Stand September 2020)
- Kursunterlagen von Alexander Achatz BA MA (Zeichensetzung, Textsorten, Tempora)
