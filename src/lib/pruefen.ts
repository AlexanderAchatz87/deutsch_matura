/** Für Textvergleiche: Kleinschreibung, ohne Satzzeichen und Bindestriche. */
export function normalisieren(s: string): string {
  return s
    .toLowerCase()
    .replace(/[„“"'‚‘.,;:!?()\-–/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/**
 * Textantwort prüfen. Weil es hier um Rechtschreibung geht, gilt nur exakte Schreibung (ohne Satzzeichen)
 * als richtig; bei 1 Zeichen Abweichung gibt es den Hinweis „fast“ – das zählt aber als falsch.
 */
export function textPruefen(eingabe: string, loesungen: string[], exakt = false): 'richtig' | 'fast' | 'falsch' {
  const e = normalisieren(eingabe);
  if (!e) return 'falsch';
  const roh = (s: string) => s.trim().replace(/[.,;:!?]+$/, '').replace(/\s+/g, ' ');
  let fast = false;
  for (const l of loesungen) {
    const n = normalisieren(l);
    if (n === e && (!exakt || roh(l) === roh(eingabe))) return 'richtig';
    if (n === e) { fast = true; continue; }
    if (levenshtein(n, e) <= 1 || n.toLowerCase() === e.toLowerCase()) fast = true;
  }
  return fast ? 'fast' : 'falsch';
}

/** Wörter zählen wie bei der Matura: alles, was durch Leerzeichen getrennt ist und einen Buchstaben oder eine Ziffer enthält. */
export function woerterZaehlen(text: string): number {
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** Zerlegt einen Satz für Komma-Aufgaben: Wörter ohne Kommas, Status der Lücke nach jedem Wort. */
export function kommaZerlegen(satz: string): { woerter: string[]; luecken: ('pflicht' | 'frei' | 'nein')[] } {
  const roh = satz.split(/\s+/).filter(Boolean);
  const woerter: string[] = [];
  const luecken: ('pflicht' | 'frei' | 'nein')[] = [];
  for (const w of roh) {
    if (w.endsWith('(,)')) { woerter.push(w.slice(0, -3)); luecken.push('frei'); }
    else if (w.endsWith(',')) { woerter.push(w.slice(0, -1)); luecken.push('pflicht'); }
    else { woerter.push(w); luecken.push('nein'); }
  }
  return { woerter, luecken };
}

export interface FehlerTeil { anzeige: string; richtig: string; fehler: boolean; erklaerung?: string }

/** Zerlegt einen Fehlertext: Wörter sind Folgen ohne Leerzeichen; {falsch|richtig|Erklärung} darf Leerzeichen enthalten. */
export function fehlerZerlegen(text: string): FehlerTeil[] {
  const teile = text.match(/(?:\{[^}]*\}|[^\s{])+/g) ?? [];
  return teile.map((t) => {
    if (!t.includes('{')) return { anzeige: t, richtig: t, fehler: false };
    let erklaerung: string | undefined;
    const anzeige = t.replace(/\{([^}]*)\}/g, (_, g: string) => g.split('|')[0]);
    const richtig = t.replace(/\{([^}]*)\}/g, (_, g: string) => {
      const [, r, e] = g.split('|');
      if (e) erklaerung = e;
      return r;
    });
    return { anzeige, richtig, fehler: true, erklaerung };
  });
}

/** Zerlegt einen Lückentext in Textstücke und Lücken (erste Option = richtig). */
export function lueckenZerlegen(text: string): (string | string[])[] {
  return text.split(/(\[[^\]]+\])/g).filter((t) => t !== '').map((t) => (t.startsWith('[') ? t.slice(1, -1).split('|') : t));
}
