import type { Bereich, Kapitel } from '../types';
import { zeichensetzung } from './zeichensetzung';
import { rechtschreibung } from './rechtschreibung';
import { grammatik } from './grammatik';
import { textsorten } from './textsorten';

export const BEREICHE: Bereich[] = [
  { id: 'rechtschreibung', nummer: 1, titel: 'Rechtschreibung', themen: 'das/dass, Groß- und Kleinschreibung, s-Laute, Getrennt- und Zusammenschreibung, Problemwörter', kapitel: rechtschreibung },
  { id: 'grammatik', nummer: 2, titel: 'Grammatik', themen: 'Zeiten und Zeitenfolge, Konjunktiv, Fälle, Kongruenz, Satzbau', kapitel: grammatik },
  { id: 'zeichensetzung', nummer: 3, titel: 'Zeichensetzung', themen: 'Komma-Regeln, Satzzeichen, wörtliche Rede und Zitate', kapitel: zeichensetzung },
  { id: 'ausdruck', nummer: 4, titel: 'Ausdruck und Stil', themen: 'Wortwahl, Satzbau, Verknüpfungen, Umgangssprache vermeiden' },
  { id: 'wortschatz', nummer: 5, titel: 'Wortschatz, Synonyme, Fremdwörter', themen: 'treffende Verben, Synonyme, Fremdwörter richtig verwenden' },
  { id: 'fehlersuche', nummer: 6, titel: 'Fehlersuche und Textkorrektur', themen: 'Fehler erkennen, einordnen und korrigieren – wie bei der Korrektur der Matura' },
  { id: 'wertigkeit', nummer: 7, titel: 'Wertigkeit der Sprache', themen: 'Sprachebenen, Dialekt und Standard, Jugendsprache, Anglizismen, Sprachwandel, Sprachkritik und Manipulation' },
  { id: 'textsorten', nummer: 8, titel: 'Textsorten', themen: 'Zusammenfassung, Leserbrief, Kommentar, Meinungsrede, Erörterung, Textanalyse, Textinterpretation', kapitel: textsorten },
];

export const KAPITEL: Kapitel[] = BEREICHE.flatMap((b) => (b.kapitel ? [b.kapitel] : []));
export const kapitel = (id: string) => KAPITEL.find((k) => k.id === id);
