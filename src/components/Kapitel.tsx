import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Abschnitt, Aufgabe, Kapitel, SchrittId } from '../types';
import { useFortschritt, BESTEHEN } from '../lib/fortschritt';
import { Text, inline } from '../lib/format';
import { auswahl, mischen } from '../lib/zufall';
import { gehe } from '../lib/route';
import { TabelleAnzeige } from './aufgaben/Aufgaben';
import { Ablauf } from './aufgaben/Ablauf';
import { Schreibaufgabe } from './Werkstatt';
import { schreibaufgabe } from '../content/schreibaufgaben';

/** Die sechs Schritte eines Kapitels; Training und Schreibaufgabe sind je Kapitel verschieden. */
export function schritte(k: Kapitel): { id: SchrittId; titel: string; info: string }[] {
  const a = k.schreibaufgabe ? schreibaufgabe(k.schreibaufgabe) : undefined;
  return [
    { id: 'lernen', titel: 'Regeln', info: 'kurz und klar' },
    { id: 'ueben', titel: 'Üben', info: 'gemischte Aufgaben' },
    { id: 'training', titel: k.training.titel, info: k.training.info },
    { id: 'korrektur', titel: 'Textkorrektur', info: 'Fehler finden' },
    { id: 'schreiben', titel: 'Schreiben', info: a ? `${a.textsorte} + KI-Feedback` : 'Text + KI-Feedback' },
    { id: 'test', titel: 'Kapiteltest', info: `Abzeichen ab ${BESTEHEN} %` },
  ];
}
export const ANZAHL_SCHRITTE = 6;

const RUNDE = 10;

export function KapitelAnsicht({ k, schritt: rohSchritt }: { k: Kapitel; schritt?: string }) {
  let roh = rohSchritt;
  const f = useFortschritt();
  const ks = f.stand.k[k.id] ?? { s: [] };
  const SCHRITTE = useMemo(() => schritte(k), [k]);
  if (roh === 'komma') roh = 'training'; // alte Direktlinks
  const schritt: SchrittId = SCHRITTE.some((s) => s.id === roh) ? (roh as SchrittId) : (SCHRITTE.find((s) => !ks.s.includes(s.id))?.id ?? 'lernen');
  const inhalt = useRef<HTMLDivElement>(null);
  const navi = useRef<HTMLOListElement>(null);
  const regeln = useMemo(() => Object.fromEntries(k.abschnitte.map((a) => [a.id, a.titel])), [k]);

  useEffect(() => {
    inhalt.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
    navi.current?.querySelector('.aktiv')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [schritt]);

  const zu = (s: SchrittId) => gehe('kapitel', k.id, s);
  const fertig = (s: SchrittId) => f.schrittFertig(k.id, s);
  const nach = (s: SchrittId) => SCHRITTE[SCHRITTE.findIndex((x) => x.id === s) + 1];
  const weiterNach = (s: SchrittId) => { const n = nach(s); return n ? { text: `Weiter: ${n.titel}`, onClick: () => zu(n.id) } : undefined; };

  return (
    <div className="modul">
      <aside className="schritte">
        <button className="zurueck" onClick={() => gehe()}>← Kursübersicht</button>
        <div className="modul-nr">Kapitel</div>
        <h2 className="modul-titel">{k.titel}</h2>
        <ol ref={navi}>
          {SCHRITTE.map((s, i) => {
            const erledigt = ks.s.includes(s.id);
            return (
              <li key={s.id}>
                <button className={'schritt' + (schritt === s.id ? ' aktiv' : '') + (erledigt ? ' erledigt' : '')} onClick={() => zu(s.id)}>
                  <span className="schritt-nr">{erledigt ? '✓' : i + 1}</span>
                  <span><span className="schritt-titel">{s.titel}</span><span className="schritt-info">{s.info}</span></span>
                </button>
              </li>
            );
          })}
        </ol>
        {ks.t !== undefined && <p className="bestwert">Bester Test: <strong className={ks.t >= BESTEHEN ? 'gut' : ''}>{ks.t} %</strong></p>}
      </aside>

      <div className="inhalt" ref={inhalt}>
        <div className="inhalt-innen">
          {schritt === 'lernen' && (
            <>
              <p className="ueberzeile">Regeln</p>
              <h1>{k.titel}</h1>
              <div className="lernziel"><strong>Das kannst du danach:</strong> {k.lernziel}</div>
              <nav className="inhaltsverzeichnis">
                {k.abschnitte.map((a) => <a key={a.id} href={`#${a.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(a.id)?.scrollIntoView({ behavior: 'smooth' }); }}>{a.titel}</a>)}
              </nav>
              {k.abschnitte.map((a) => <AbschnittAnzeige key={a.id} a={a} />)}
              <div className="knopf-reihe"><button className="knopf primaer" onClick={() => { fertig('lernen'); zu('ueben'); }}>Gelesen – weiter zum Üben</button></div>
            </>
          )}

          {schritt === 'ueben' && (
            <Runde
              key={'ueben-' + k.id} ueberzeile="Üben" titel="Gemischte Aufgaben"
              text={`Jede Runde stellt ${RUNDE} Aufgaben aus einem Pool von ${k.uebungen.length} zusammen. Falsch beantwortete Aufgaben kommen am Ende noch einmal.`}
              neu={() => auswahl(k.uebungen, RUNDE)} regeln={regeln}
              onFertig={() => fertig('ueben')} weiter={weiterNach('ueben')}
            />
          )}

          {schritt === 'training' && (
            <Runde
              key={'training-' + k.id} ueberzeile="Training" titel={k.training.titel}
              text={`${RUNDE} Aufgaben pro Runde aus einem Pool von ${k.training.pool.length}. ${k.training.text} Ab 80 % ist der Schritt erledigt.`}
              neu={() => auswahl(k.training.pool, RUNDE)} regeln={regeln}
              onFertig={(r, g) => { if (r / g >= 0.8) fertig('training'); }} weiter={weiterNach('training')}
            />
          )}

          {schritt === 'korrektur' && (
            <Runde
              key={'korrektur-' + k.id} ueberzeile="Textkorrektur" titel="Finde die Fehler"
              text={`Lies jeden Text wie ein Korrektor bei der Matura. ${k.korrekturHinweis} Danach siehst du die Korrekturen mit Begründung.`}
              neu={() => mischen(k.korrektur)} regeln={regeln}
              onFertig={() => fertig('korrektur')} weiter={weiterNach('korrektur')}
            />
          )}

          {schritt === 'schreiben' && <Schreiben k={k} />}

          {schritt === 'test' && <Test k={k} regeln={regeln} />}
        </div>
      </div>
    </div>
  );
}

export function AbschnittAnzeige({ a }: { a: Abschnitt }) {
  return (
    <section className="abschnitt" id={a.id}>
      <h2>{a.titel}</h2>
      {a.text && <Text text={a.text} />}
      {a.tabelle && <TabelleAnzeige t={a.tabelle} />}
      {a.beispiele && (
        <ul className="beispiele">
          {a.beispiele.map(([b, e], i) => <li key={i}><span className="beispiel-satz">{b}</span><span className="beispiel-info">{inline(e)}</span></li>)}
        </ul>
      )}
      {a.achtung && (
        <div className="kasten achtung">
          <strong>Typischer Fehler:</strong> <s>{a.achtung[0]}</s> → <strong>{a.achtung[1]}</strong>
        </div>
      )}
      {a.merke && <div className="kasten merke"><strong>Merke:</strong> {inline(a.merke)}</div>}
    </section>
  );
}

function Runde({ ueberzeile, titel, text, neu, regeln, onFertig, weiter }: {
  ueberzeile: string; titel: string; text: string; neu: () => Aufgabe[]; regeln: Record<string, string>;
  onFertig: (richtig: number, gesamt: number) => void; weiter?: { text: string; onClick: () => void };
}) {
  const [runde, setRunde] = useState(0);
  const [aufgaben, setAufgaben] = useState(neu);
  return (
    <>
      <p className="ueberzeile">{ueberzeile}</p>
      <h1>{titel}</h1>
      <p className="einleitung">{text}</p>
      <Ablauf
        key={runde} aufgaben={aufgaben} modus="training" regeln={regeln}
        onFertig={onFertig}
        onNeustart={() => { setAufgaben(neu()); setRunde(runde + 1); }}
        weiter={weiter}
      />
    </>
  );
}

function Schreiben({ k }: { k: Kapitel }) {
  const f = useFortschritt();
  const a = k.schreibaufgabe ? schreibaufgabe(k.schreibaufgabe) : undefined;
  if (!a) return <p>Für dieses Kapitel gibt es noch keine Schreibaufgabe.</p>;
  return (
    <>
      <p className="ueberzeile">Schreiben</p>
      <h1>Jetzt anwenden: {a.textsorte}</h1>
      <p className="einleitung">
        {k.schreibHinweis && <>{inline(k.schreibHinweis)} </>}
        Danach holst du dir mit deinem KI-Tool ein Feedback nach dem offiziellen Beurteilungsraster.
      </p>
      <Schreibaufgabe a={a} onPrompt={() => f.schrittFertig(k.id, 'schreiben')} />
    </>
  );
}

function Test({ k, regeln }: { k: Kapitel; regeln: Record<string, string> }) {
  const f = useFortschritt();
  const [lauf, setLauf] = useState(0);
  const [aufgaben, setAufgaben] = useState<Aufgabe[] | null>(null);
  const [pruefung, setPruefung] = useState(true);
  const bester = f.stand.k[k.id]?.t;
  const starten = (p: boolean) => { setPruefung(p); setAufgaben(k.test()); setLauf(lauf + 1); };
  const onFertig = useCallback((r: number, g: number) => f.testErgebnis(k.id, Math.round((r / g) * 100), pruefung), [f, k.id, pruefung]);

  if (!aufgaben) {
    return (
      <>
        <p className="ueberzeile">Kapiteltest</p>
        <h1>{k.titel} abschließen</h1>
        <div className="fall-karte">
          <p>Der Test stellt <strong>13 Aufgaben</strong> neu zusammen: Aufgaben aus dem {k.training.titel}, gemischte Aufgaben und eine Textkorrektur.</p>
          <ul>
            <li>Ab <strong>{BESTEHEN} %</strong> bekommst du das Abzeichen <strong>{k.abzeichen.symbol} {k.abzeichen.name}</strong> und 100 XP.</li>
            <li>Jede Aufgabe zählt nur einmal. Du kannst den Test beliebig oft wiederholen; gewertet wird dein bestes Ergebnis.</li>
            <li><strong>Prüfungsmodus:</strong> {k.testMinuten} Minuten Zeit, wie unter Prüfungsbedingungen. Bestehst du so, gibt es zusätzlich das Abzeichen ⏱️.</li>
          </ul>
          {bester !== undefined && <p>Dein bestes Ergebnis bisher: <strong>{bester} %</strong></p>}
        </div>
        <div className="knopf-reihe">
          <button className="knopf" onClick={() => starten(false)}>Ohne Zeitlimit</button>
          <button className="knopf primaer" onClick={() => starten(true)}>⏱️ Prüfungsmodus starten</button>
        </div>
      </>
    );
  }
  return (
    <>
      <p className="ueberzeile">Kapiteltest{pruefung ? ' · Prüfungsmodus' : ''}</p>
      <h1>{k.titel}</h1>
      <Ablauf
        key={lauf} aufgaben={aufgaben} modus="test" regeln={regeln}
        zeitlimit={pruefung ? k.testMinuten * 60 : undefined}
        onFertig={onFertig}
        onNeustart={() => setAufgaben(null)}
        weiter={{ text: 'Zur Kursübersicht', onClick: () => gehe() }}
      />
    </>
  );
}
