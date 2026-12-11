import { useEffect, useMemo, useState } from 'react';
import type { Feedback, Schreibaufgabe as Aufgabe } from '../types';
import { SCHREIBAUFGABEN, schreibaufgabe } from '../content/schreibaufgaben';
import { useFortschritt, heute } from '../lib/fortschritt';
import { Text, inline } from '../lib/format';
import { woerterZaehlen } from '../lib/pruefen';
import { kiPrompt, ergebnisLesen, STUFEN, DIMENSIONEN, NOTEN } from '../lib/prompt';
import { gehe } from '../lib/route';
import { uhr } from './aufgaben/Ablauf';

/** Seite „Schreibwerkstatt“: Übersicht oder eine einzelne Aufgabe. */
export function Werkstatt({ id }: { id?: string }) {
  const a = id ? schreibaufgabe(id) : undefined;
  if (a) {
    return (
      <div className="seite schmal">
        <button className="zurueck" onClick={() => gehe('schreiben')}>← Schreibwerkstatt</button>
        <p className="ueberzeile">Schreibwerkstatt · {a.textsorte}</p>
        <h1>{a.thema}</h1>
        <Schreibaufgabe a={a} />
      </div>
    );
  }
  return <Uebersicht />;
}

function Uebersicht() {
  const { stand } = useFortschritt();
  return (
    <div className="seite schmal">
      <p className="ueberzeile">Schreibwerkstatt</p>
      <h1>Schreiben wie bei der Matura</h1>
      <p className="einleitung">Jede Aufgabe ist aufgebaut wie bei der SRDP: Situation, Arbeitsaufträge, Textbeilage und Wortanzahl. Du schreibst am Gerät oder – wie bei der Matura – mit der Hand.</p>
      <h2>So funktioniert das KI-Feedback</h2>
      <ol className="schritt-liste">
        <li><strong>Schreiben:</strong> im Übungsmodus mit Hilfen oder im Prüfungsmodus mit Zeitlimit.</li>
        <li><strong>Prompt kopieren:</strong> Die App erstellt einen Bewertungsauftrag mit Aufgabe, Textbeilage, Textsortenkriterien und dem offiziellen SRDP-Beurteilungsraster – und mit deinem Text.</li>
        <li><strong>In dein KI-Tool einfügen</strong> (z. B. ChatGPT, Claude, Copilot oder Gemini). Handschriftlich? Dann hängst du ein Foto deines Textes an.</li>
        <li><strong>Ergebnis speichern:</strong> Die KI liefert Stufen je Dimension, eine Fehlerliste mit Korrekturen, Verbesserungsvorschläge und eine Note. Die letzte Zeile fügst du hier ein – so siehst du deinen Fortschritt.</li>
      </ol>
      <div className="kasten merke">
        <strong>Gut zu wissen:</strong> Die App selbst schickt nichts ins Internet. Die KI-Bewertung ist eine Orientierung – keine echte Matura-Note. Besprich auffällige Ergebnisse mit deiner Lehrkraft.
      </div>
      <h2>Aufgaben</h2>
      <div className="modul-gitter">
        {SCHREIBAUFGABEN.map((a) => {
          const l = stand.f[a.id] ?? [];
          return (
            <button key={a.id} className="modul-kachel" onClick={() => gehe('schreiben', a.id)}>
              <span className="nummer">✒️</span>
              <span className="kachel-titel">{a.textsorte}: {a.thema}</span>
              <span className="kachel-themen">{a.woerter[0]}–{a.woerter[1]} Wörter · {a.minuten} Min. im Prüfungsmodus</span>
              <span className="kachel-status">{l.length ? `${l.length}× bewertet · letzte Note ${l[l.length - 1].note}` : 'Schreiben →'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface Entwurf { text: string; hand: boolean; start?: number; abgegeben?: boolean; pruefung: boolean; handWoerter?: number }
const entwurfLeer = (): Entwurf => ({ text: '', hand: false, pruefung: false });

function useEntwurf(id: string): [Entwurf, (f: (e: Entwurf) => Entwurf) => void] {
  const schluessel = 'deutsch-matura-entwurf-' + id;
  const [e, setE] = useState<Entwurf>(() => {
    try { return { ...entwurfLeer(), ...JSON.parse(localStorage.getItem(schluessel) ?? '{}') }; } catch { return entwurfLeer(); }
  });
  useEffect(() => { try { localStorage.setItem(schluessel, JSON.stringify(e)); } catch { /* privater Modus */ } }, [e, schluessel]);
  return [e, setE];
}

type Reiter = 'aufgabe' | 'schreiben' | 'feedback';

/** Eine Schreibaufgabe mit Aufgabenblatt, Editor, Prüfungsmodus und KI-Feedback. */
export function Schreibaufgabe({ a, onPrompt }: { a: Aufgabe; onPrompt?: () => void }) {
  const [e, setE] = useEntwurf(a.id);
  const [reiter, setReiter] = useState<Reiter>('aufgabe');
  const [jetzt, setJetzt] = useState(Date.now());
  const laeuft = e.pruefung && e.start !== undefined && !e.abgegeben;
  const rest = e.start !== undefined ? Math.round((e.start + a.minuten * 60_000 - jetzt) / 1000) : a.minuten * 60;
  const woerter = e.hand ? (e.handWoerter ?? 0) : woerterZaehlen(e.text);

  useEffect(() => {
    if (!laeuft) return;
    const t = setInterval(() => setJetzt(Date.now()), 1000);
    return () => clearInterval(t);
  }, [laeuft]);
  useEffect(() => {
    if (laeuft && rest <= 0) { setE((x) => ({ ...x, abgegeben: true })); setReiter('feedback'); }
  }, [laeuft, rest, setE]);

  const pruefungStarten = () => { setE((x) => ({ ...x, pruefung: true, start: Date.now(), abgegeben: false })); setJetzt(Date.now()); setReiter('aufgabe'); };
  const abgeben = () => { setE((x) => ({ ...x, abgegeben: true })); setReiter('feedback'); };
  const modusWechseln = (pruefung: boolean) => {
    if (laeuft && !confirm('Die laufende Prüfung abbrechen?')) return;
    setE((x) => ({ ...x, pruefung, start: undefined, abgegeben: false }));
  };
  const hilfen = !e.pruefung;
  const gesperrt = e.pruefung && (e.start === undefined || !!e.abgegeben);

  return (
    <div className="werkstatt">
      <div className="umschalter" role="tablist" aria-label="Modus">
        <button className={!e.pruefung ? 'aktiv' : ''} onClick={() => modusWechseln(false)}>Übungsmodus</button>
        <button className={e.pruefung ? 'aktiv' : ''} onClick={() => modusWechseln(true)}>⏱️ Prüfungsmodus</button>
      </div>

      {e.pruefung && e.start === undefined && (
        <div className="fall-karte pruef-start">
          <p><strong>Prüfungsmodus:</strong> {a.minuten} Minuten für Lesen, Planen, Schreiben und Überarbeiten – ohne Steckbrief, Formulierungshilfen und Checkliste. Bei der Matura hast du für zwei Texte 300 Minuten.</p>
          <p className="hinweis-text">Tipp für die Zeit: ca. 25 Min. lesen und planen, 50 Min. schreiben, 15 Min. überarbeiten. Ein Wörterbuch ist erlaubt.</p>
          <div className="knopf-reihe"><button className="knopf primaer" onClick={pruefungStarten}>Prüfung starten</button></div>
        </div>
      )}

      {laeuft && (
        <div className={'pruef-leiste' + (rest < 600 ? ' knapp' : '')} role="timer">
          <span>⏱️ <strong>{uhr(Math.max(0, rest))}</strong></span>
          <span>{e.hand ? 'Papier' : `${woerter} Wörter`}</span>
          <button className="knopf" onClick={abgeben}>Abgeben</button>
        </div>
      )}
      {e.pruefung && e.abgegeben && (
        <div className="kasten merke">Abgegeben{rest <= 0 ? ' – die Zeit ist abgelaufen' : ` nach ${uhr(a.minuten * 60 - Math.max(0, rest))} Minuten`}. Jetzt holst du dir dein Feedback. <button className="link-knopf" onClick={pruefungStarten}>Neue Prüfung starten</button></div>
      )}

      {!(e.pruefung && e.start === undefined) && (
        <>
          <div className="reiter" role="tablist">
            <button className={reiter === 'aufgabe' ? 'aktiv' : ''} onClick={() => setReiter('aufgabe')}>1 Aufgabe</button>
            <button className={reiter === 'schreiben' ? 'aktiv' : ''} onClick={() => setReiter('schreiben')}>2 Schreiben</button>
            <button className={reiter === 'feedback' ? 'aktiv' : ''} onClick={() => setReiter('feedback')}>3 KI-Feedback</button>
          </div>

          {reiter === 'aufgabe' && (
            <>
              <Aufgabenblatt a={a} />
              {hilfen && <Hilfen a={a} />}
              <div className="knopf-reihe"><button className="knopf primaer" onClick={() => setReiter('schreiben')}>Weiter zum Schreiben</button></div>
            </>
          )}

          {reiter === 'schreiben' && (
            <>
              <div className="umschalter klein">
                <button className={!e.hand ? 'aktiv' : ''} onClick={() => setE((x) => ({ ...x, hand: false }))}>⌨️ Am Gerät tippen</button>
                <button className={e.hand ? 'aktiv' : ''} onClick={() => setE((x) => ({ ...x, hand: true }))}>✍️ Mit der Hand schreiben</button>
              </div>
              {e.hand ? (
                <div className="fall-karte">
                  <p><strong>Wie bei der Matura:</strong> Schreib deinen Text auf Papier. Achte auf eine gut lesbare Schrift und markiere Absätze mit einer Leerzeile.</p>
                  <ol>
                    <li>Schreiben und überarbeiten{e.pruefung ? ' – der Timer läuft' : ''}.</li>
                    <li>Wörter zählen (bei der Matura musst du das auch selbst tun).</li>
                    <li>Jede Seite gerade, vollständig und bei gutem Licht fotografieren.</li>
                    <li>Im Reiter „KI-Feedback“ den Prompt kopieren und das Foto in deinem KI-Tool anhängen.</li>
                  </ol>
                  <label className="feld-label">Gezählte Wörter: <input className="eingabe kurz" inputMode="numeric" value={e.handWoerter ?? ''} disabled={gesperrt && !e.abgegeben} onChange={(ev) => setE((x) => ({ ...x, handWoerter: Number(ev.target.value.replace(/\D/g, '')) || undefined }))} /></label>
                </div>
              ) : (
                <>
                  <textarea
                    className="schreibfeld" value={e.text} readOnly={gesperrt} lang="de-AT"
                    spellCheck={false} autoCorrect="off" autoCapitalize="sentences"
                    placeholder={a.textsorte === 'Leserbrief' ? 'Sehr geehrte Redaktion,\n\n…' : a.textsorte === 'Meinungsrede' ? 'Sehr geehrte …,\n\n…' : 'Hier schreibst du deinen Text …'}
                    onChange={(ev) => setE((x) => ({ ...x, text: ev.target.value }))}
                  />
                  <Wortzaehler woerter={woerter} bereich={a.woerter} absaetze={e.text.split(/\n\s*\n/).filter((x) => x.trim()).length} />
                  <p className="hinweis-text">Die Rechtschreibprüfung ist ausgeschaltet – wie bei der Matura. Dein Entwurf wird automatisch auf diesem Gerät gespeichert.</p>
                </>
              )}
              {hilfen && <Checkliste a={a} />}
              <div className="knopf-reihe">
                {laeuft && <button className="knopf" onClick={abgeben}>Abgeben</button>}
                <button className="knopf primaer" onClick={() => setReiter('feedback')}>Weiter zum KI-Feedback</button>
              </div>
            </>
          )}

          {reiter === 'feedback' && (
            laeuft
              ? <div className="kasten merke">Die Prüfung läuft noch. Gib zuerst ab – danach holst du dir das Feedback. <button className="knopf" onClick={abgeben}>Jetzt abgeben</button></div>
              : <KiFeedback a={a} e={e} woerter={woerter} onPrompt={onPrompt} />
          )}
        </>
      )}
    </div>
  );
}

/** Zusammenfassung, Erörterung, Meinungsrede, Textanalyse … sind weiblich; Leserbrief, Kommentar männlich. */
const weiblich = (t: string) => /(ung|rede|analyse|interpretation)$/i.test(t);

function Aufgabenblatt({ a }: { a: Aufgabe }) {
  return (
    <>
      <section className="aufgabenblatt">
        <p className="ueberzeile">Aufgabenstellung</p>
        <h2>Thema: {a.thema}</h2>
        <p><strong>Verfasse {weiblich(a.textsorte) ? 'eine' : 'einen'} {a.textsorte}.</strong></p>
        <Text text={a.situation} />
        <p>Lies den Text <em>{a.beilage.titel}</em> von {a.beilage.autor} (Textbeilage 1).</p>
        <p>Verfasse nun {weiblich(a.textsorte) ? 'die' : 'den'} {a.textsorte} und bearbeite dabei die folgenden Arbeitsaufträge:</p>
        <ul className="arbeitsauftraege">{a.arbeitsauftraege.map((x, i) => <li key={i}>{x}</li>)}</ul>
        <p>Schreib zwischen <strong>{a.woerter[0]} und {a.woerter[1]} Wörter</strong>. Markiere Absätze mit einer Leerzeile.</p>
      </section>
      <article className="beilage">
        <p className="beilage-kopf">Textbeilage 1</p>
        <h3>{a.beilage.titel}</h3>
        {a.beilage.untertitel && <p className="beilage-unter">{a.beilage.untertitel}</p>}
        <p className="beilage-quelle">{a.beilage.autor && <>{a.beilage.autor} · </>}{a.beilage.quelle}</p>
        <ol className="beilage-text">{a.beilage.text.split(/\n\n/).map((p, i) => <li key={i}>{inline(p)}</li>)}</ol>
      </article>
    </>
  );
}

function Hilfen({ a }: { a: Aufgabe }) {
  return (
    <div className="hilfen">
      <details className="hilfe">
        <summary>📋 Steckbrief: {a.textsorte}</summary>
        {a.steckbrief.map((s, i) => <div key={i}><h4>{s.titel}</h4><Text text={s.text} /></div>)}
      </details>
      <details className="hilfe">
        <summary>💬 Formulierungshilfen</summary>
        {a.formulierungshilfen.map((g, i) => (
          <div key={i}><h4>{g.titel}</h4><ul>{g.beispiele.map((b, j) => <li key={j}>{b}</li>)}</ul></div>
        ))}
      </details>
    </div>
  );
}

function Checkliste({ a }: { a: Aufgabe }) {
  const [ok, setOk] = useState<Set<number>>(new Set());
  return (
    <details className="hilfe" open>
      <summary>✅ Checkliste vor der Abgabe ({ok.size}/{a.checkliste.length})</summary>
      <ul className="checkliste">
        {a.checkliste.map((c, i) => (
          <li key={i}>
            <label><input type="checkbox" checked={ok.has(i)} onChange={() => { const n = new Set(ok); if (n.has(i)) n.delete(i); else n.add(i); setOk(n); }} /> {inline(c)}</label>
          </li>
        ))}
      </ul>
    </details>
  );
}

function Wortzaehler({ woerter, bereich: [min, max], absaetze }: { woerter: number; bereich: [number, number]; absaetze: number }) {
  const status = woerter < min ? (woerter >= min * 0.9 ? 'knapp' : 'zuwenig') : woerter > max ? (woerter <= max * 1.1 ? 'knapp' : 'zuviel') : 'ok';
  const text = { zuwenig: `noch ${min - woerter} bis ${min}`, knapp: woerter < min ? `knapp unter ${min}` : `knapp über ${max}`, zuviel: `${woerter - max} zu viel`, ok: 'im Rahmen ✓' }[status];
  return (
    <div className={'wortzaehler ' + status}>
      <div className="wz-balken"><span style={{ width: `${Math.min(100, (woerter / (max * 1.1)) * 100)}%` }} /><i style={{ left: `${(min / (max * 1.1)) * 100}%` }} /><i style={{ left: `${(max / (max * 1.1)) * 100}%` }} /></div>
      <span><strong>{woerter}</strong> Wörter · Ziel {min}–{max} · {text}</span>
      <span>{absaetze} {absaetze === 1 ? 'Absatz' : 'Absätze'}</span>
    </div>
  );
}

async function kopieren(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* Fallback */ }
  try {
    const t = document.createElement('textarea');
    t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  } catch { return false; }
}

function KiFeedback({ a, e, woerter, onPrompt }: { a: Aufgabe; e: Entwurf; woerter: number; onPrompt?: () => void }) {
  const { stand, feedbackSpeichern, feedbackLoeschen } = useFortschritt();
  const [kopiert, setKopiert] = useState<null | 'ok' | 'fehler'>(null);
  const prompt = useMemo(() => kiPrompt(a, { text: e.text, foto: e.hand, pruefungsmodus: e.pruefung, minuten: a.minuten }), [a, e.text, e.hand, e.pruefung]);
  const zuKurz = !e.hand && woerter < 50;
  const verlauf = stand.f[a.id] ?? [];

  const kopierenKlick = async () => {
    const ok = await kopieren(prompt);
    setKopiert(ok ? 'ok' : 'fehler');
    if (ok) onPrompt?.();
  };

  return (
    <div className="feedback">
      <section className="feedback-schritt">
        <h3><span className="schritt-nr">1</span> Bewertungsauftrag kopieren</h3>
        <p>
          {e.hand
            ? 'Der Auftrag enthält die Aufgabe, die Textbeilage, die Kriterien der Textsorte und das SRDP-Beurteilungsraster. Die KI soll dein Foto zuerst wortgetreu abschreiben und dann bewerten.'
            : 'Der Auftrag enthält die Aufgabe, die Textbeilage, die Kriterien der Textsorte, das SRDP-Beurteilungsraster – und deinen Text.'}
        </p>
        {zuKurz && <p className="schlecht">Dein Text hat erst {woerter} Wörter. Schreib zuerst deinen Text – oder wechsle auf „Mit der Hand schreiben“.</p>}
        <div className="knopf-gruppe">
          <button className="knopf primaer" disabled={zuKurz} onClick={kopierenKlick}>📋 Bewertungsauftrag kopieren</button>
          {kopiert === 'ok' && <span className="gut kopiert">✓ Kopiert!</span>}
          {kopiert === 'fehler' && <span className="schlecht kopiert">Kopieren nicht möglich – markiere den Text unten und kopiere ihn selbst.</span>}
        </div>
        <details className="hilfe">
          <summary>Auftrag ansehen ({prompt.length.toLocaleString('de-AT')} Zeichen)</summary>
          <textarea className="prompt-vorschau" readOnly value={prompt} onFocus={(ev) => ev.target.select()} />
        </details>
      </section>

      <section className="feedback-schritt">
        <h3><span className="schritt-nr">2</span> In dein KI-Tool einfügen</h3>
        <ul>
          <li>Öffne dein KI-Tool (z. B. ChatGPT, Claude, Copilot oder Gemini) und starte einen <strong>neuen Chat</strong>.</li>
          <li>Füge den Auftrag ein{e.hand ? <> und <strong>hänge die Fotos deines Textes an</strong></> : ''}. Dann absenden.</li>
          <li>Lies das Feedback genau – vor allem die Fehlerliste. Schreib die Sätze mit Fehlern richtig ab: So prägen sich die Regeln ein.</li>
        </ul>
        <p className="hinweis-text">Datenschutz: Unterschreib den Übungstext höchstens mit deinem Vornamen und nutze ein Tool, das deine Schule oder dein Betrieb erlaubt.</p>
      </section>

      <section className="feedback-schritt">
        <h3><span className="schritt-nr">3</span> Ergebnis speichern</h3>
        <Ergebnis woerter={woerter} onSpeichern={(f) => feedbackSpeichern(a.id, f)} />
      </section>

      {verlauf.length > 0 && (
        <section className="feedback-schritt">
          <h3>Dein Verlauf</h3>
          <Verlauf liste={verlauf} onLoeschen={(i) => { if (confirm('Diesen Eintrag löschen?')) feedbackLoeschen(a.id, i); }} />
        </section>
      )}
    </div>
  );
}

const notenVorschlag = (s: number[]) => (s.some((x) => x === 0) ? 5 : Math.round(s.reduce((a, x) => a + (5 - x), 0) / s.length));

function Ergebnis({ woerter, onSpeichern }: { woerter: number; onSpeichern: (f: Feedback) => void }) {
  const [antwort, setAntwort] = useState('');
  const [stufen, setStufen] = useState<[number, number, number, number] | null>(null);
  const [note, setNote] = useState<number | null>(null);
  const [w, setW] = useState<number | undefined>(undefined);
  const [fehler, setFehler] = useState(false);
  const [gespeichert, setGespeichert] = useState(false);

  const lesen = (t: string) => {
    setAntwort(t);
    setGespeichert(false);
    const r = ergebnisLesen(t);
    if (r) { setStufen(r.stufen); setNote(r.note); setW(r.woerter); setFehler(false); } else setFehler(t.trim().length > 0);
  };
  const s = stufen ?? [2, 2, 2, 2];
  const setze = (i: number, v: number) => {
    const n = [...s] as [number, number, number, number];
    n[i] = v;
    setStufen(n);
    setNote(notenVorschlag(n));
  };

  if (gespeichert) {
    return <p className="gut">✓ Gespeichert (+50 XP). Überarbeite deinen Text mit den Tipps und lass ihn erneut bewerten – so siehst du deinen Fortschritt. <button className="link-knopf" onClick={() => { setGespeichert(false); setAntwort(''); setStufen(null); setNote(null); }}>Weiteres Ergebnis eintragen</button></p>;
  }

  return (
    <>
      <p>Füge die <strong>Antwort der KI</strong> (oder nur die letzte Zeile mit „ERGEBNIS:“) hier ein. Du kannst die Werte auch selbst auswählen.</p>
      <textarea className="eingabe ergebnis-feld" rows={3} value={antwort} placeholder="ERGEBNIS: Inhalt=2; Textstruktur=2; Stil=1; Sprachrichtigkeit=1; Note=3; Woerter=301" onChange={(ev) => lesen(ev.target.value)} />
      {fehler && <p className="hinweis-text">Keine ERGEBNIS-Zeile gefunden – wähle die Stufen unten selbst aus.</p>}
      <div className="stufen-wahl">
        {DIMENSIONEN.map((d, i) => (
          <label key={d}>
            <span>{d}</span>
            <select value={s[i]} onChange={(ev) => setze(i, Number(ev.target.value))}>
              {STUFEN.map((st, j) => <option key={j} value={j}>{j} – {st.kurz}</option>)}
            </select>
          </label>
        ))}
        <label>
          <span>Note (Orientierung)</span>
          <select value={note ?? notenVorschlag(s)} onChange={(ev) => setNote(Number(ev.target.value))}>
            {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} – {NOTEN[n]}</option>)}
          </select>
        </label>
      </div>
      <div className="knopf-reihe">
        <button className="knopf primaer" onClick={() => {
          onSpeichern({ datum: heute(), woerter: w ?? woerter, stufen: s, note: note ?? notenVorschlag(s) });
          setGespeichert(true);
        }}>Ergebnis speichern</button>
      </div>
    </>
  );
}

function Verlauf({ liste, onLoeschen }: { liste: Feedback[]; onLoeschen: (i: number) => void }) {
  return (
    <div className="tabelle-rahmen">
      <table className="tabelle verlauf">
        <thead><tr><th>Datum</th><th>Wörter</th>{DIMENSIONEN.map((d) => <th key={d}>{d.replace('Normative ', '')}</th>)}<th>Note</th><th /></tr></thead>
        <tbody>
          {liste.map((f, i) => (
            <tr key={i}>
              <td>{f.datum.split('-').reverse().join('.')}</td>
              <td>{f.woerter || '–'}</td>
              {f.stufen.map((x, j) => <td key={j}><span className={'stufe s' + x} title={STUFEN[x].kurz}>{x}</span></td>)}
              <td><strong>{f.note}</strong></td>
              <td><button className="link-knopf" aria-label="Eintrag löschen" onClick={() => onLoeschen(i)}>✕</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
