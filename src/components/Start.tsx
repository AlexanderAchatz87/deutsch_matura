import { BEREICHE } from '../content/kurs';
import { SCHREIBAUFGABEN } from '../content/schreibaufgaben';
import { useFortschritt, BESTEHEN, serie } from '../lib/fortschritt';
import { gehe } from '../lib/route';
import { ANZAHL_SCHRITTE } from './Kapitel';

export function Start() {
  const { stand } = useFortschritt();
  const tage = serie(stand.tage);
  const texte = Object.values(stand.f).reduce((a, l) => a + l.length, 0);

  return (
    <div className="seite">
      <section className="held">
        <div>
          <p className="ueberzeile">Lehre mit Matura · Deutsch</p>
          <h1>Fit für die Deutsch-Matura</h1>
          <p className="einleitung">
            Wiederhole die Kursinhalte, wann es dir passt – auch während der Berufsschulzeit. Regeln kurz und klar,
            Übungen mit sofortiger Rückmeldung und eine Schreibwerkstatt, in der du Texte wie bei der Matura schreibst
            und dir mit deinem KI-Tool Feedback nach dem offiziellen Beurteilungsraster holst.
          </p>
          <div className="knopf-gruppe">
            <button className="knopf primaer" onClick={() => gehe('kapitel', 'rechtschreibung', 'training')}>⚡ 5 Minuten Rechtschreibung</button>
            <button className="knopf primaer" onClick={() => gehe('kapitel', 'zeichensetzung', 'training')}>⚡ 5 Minuten Kommas</button>
            <button className="knopf primaer" onClick={() => gehe('kapitel', 'grammatik', 'training')}>⚡ 5 Minuten Grammatik</button>
            <button className="knopf" onClick={() => gehe('schreiben')}>✒️ Text schreiben</button>
          </div>
        </div>
        <div className="held-karten">
          <div className="kennzahl"><span>🔥 {tage}</span> {tage === 1 ? 'Tag' : 'Tage'} in Serie</div>
          <div className="kennzahl"><span>⭐ {stand.xp}</span> XP</div>
          <div className="kennzahl"><span>🏅 {stand.a.length}</span> Abzeichen</div>
          <div className="kennzahl"><span>✒️ {texte}</span> {texte === 1 ? 'Text' : 'Texte'} mit Feedback</div>
        </div>
      </section>

      <section className="etappe">
        <h2>Themenbereiche</h2>
        <p className="etappe-text">Jedes Kapitel: Regeln lernen → üben → Textkorrektur → schreiben → Kapiteltest. Für 80 % im Test gibt es das Kapitel-Abzeichen.</p>
        <div className="modul-gitter">
          {BEREICHE.map((b) => {
            const k = b.kapitel;
            const ks = stand.k[b.id];
            const anteil = ks ? ks.s.length / ANZAHL_SCHRITTE : 0;
            const ok = (ks?.t ?? 0) >= BESTEHEN;
            return (
              <button key={b.id} className={'modul-kachel' + (k ? '' : ' bald') + (ok ? ' bestanden' : '')} disabled={!k} onClick={() => gehe('kapitel', b.id)}>
                <span className="nummer">{ok && k ? k.abzeichen.symbol : b.nummer}</span>
                <span className="kachel-titel">{b.titel}</span>
                <span className="kachel-themen">{b.themen}</span>
                <span className="kachel-status">
                  {!k ? 'in Vorbereitung' : ok ? `✓ Abzeichen „${k.abzeichen.name}“ (${ks!.t} %)` : anteil ? `${Math.round(anteil * 100)} % bearbeitet` : 'Starten →'}
                </span>
                {k && <span className="kachel-balken"><span style={{ width: `${anteil * 100}%` }} /></span>}
              </button>
            );
          })}
        </div>
      </section>

      <section className="etappe">
        <h2>Schreibwerkstatt</h2>
        <p className="etappe-text">Matura-Aufgaben mit Textbeilage – am Handy tippen oder mit der Hand schreiben und fotografieren.</p>
        <div className="modul-gitter">
          {SCHREIBAUFGABEN.map((a) => {
            const l = stand.f[a.id] ?? [];
            return (
              <button key={a.id} className="modul-kachel" onClick={() => gehe('schreiben', a.id)}>
                <span className="nummer">✒️</span>
                <span className="kachel-titel">{a.textsorte}: {a.thema}</span>
                <span className="kachel-themen">{a.woerter[0]}–{a.woerter[1]} Wörter · Textbeilage: „{a.beilage.titel}“</span>
                <span className="kachel-status">{l.length ? `Letzte Note: ${l[l.length - 1].note}` : 'Schreiben →'}</span>
              </button>
            );
          })}
          <div className="modul-kachel bald">
            <span className="nummer">＋</span>
            <span className="kachel-titel">Weitere Textsorten</span>
            <span className="kachel-themen">Kommentar, Meinungsrede, Erörterung, Textanalyse, Textinterpretation</span>
            <span className="kachel-status">in Vorbereitung</span>
          </div>
        </div>
      </section>

      <footer className="fusszeile">
        <p>Dein Lernstand wird nur in diesem Browser auf diesem Gerät gespeichert – es gibt kein Konto und keine Datenübertragung.</p>
        <p>Quellen: <a href="https://www.matura.gv.at/srdp/unterrichtssprache" target="_blank" rel="noreferrer">matura.gv.at</a>, Textsortenkatalog zur SRDP, Kursunterlagen.</p>
      </footer>
    </div>
  );
}
