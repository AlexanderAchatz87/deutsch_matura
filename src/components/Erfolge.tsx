import { useFortschritt, ABZEICHEN, serie, heute, BESTEHEN } from '../lib/fortschritt';
import { KAPITEL } from '../content/kurs';

export function Erfolge() {
  const { stand, zuruecksetzen } = useFortschritt();
  const tage = new Set(stand.tage);
  const letzte = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); return heute(d); });
  const alle = [
    ...KAPITEL.map((k) => ({ id: 'kapitel:' + k.id, symbol: k.abzeichen.symbol, name: k.abzeichen.name, text: `Kapiteltest „${k.titel}“ mit mindestens ${BESTEHEN} % bestanden.` })),
    ...Object.entries(ABZEICHEN).map(([id, a]) => ({ id, ...a })),
  ];

  return (
    <div className="seite schmal">
      <p className="ueberzeile">Erfolge</p>
      <h1>Dein Fortschritt</h1>
      <div className="held-karten reihe">
        <div className="kennzahl"><span>🔥 {serie(stand.tage)}</span> Tage in Serie</div>
        <div className="kennzahl"><span>⭐ {stand.xp}</span> XP</div>
        <div className="kennzahl"><span>📅 {stand.tage.length}</span> Lerntage</div>
      </div>

      <h2>Die letzten 4 Wochen</h2>
      <div className="kalender" aria-label="Lerntage der letzten 28 Tage">
        {letzte.map((d) => <span key={d} className={tage.has(d) ? 'aktiv' : ''} title={d.split('-').reverse().join('.')} />)}
      </div>
      <p className="hinweis-text">Schon 10 Minuten am Tag halten deine Serie am Leben – z. B. eine Runde Komma-Training.</p>

      <h2>Abzeichen</h2>
      <div className="abzeichen-gitter">
        {alle.map((a) => {
          const hat = stand.a.includes(a.id);
          return (
            <div key={a.id} className={'abzeichen' + (hat ? ' hat' : '')}>
              <span className="abzeichen-symbol">{hat ? a.symbol : '🔒'}</span>
              <strong>{a.name}</strong>
              <span>{a.text}</span>
            </div>
          );
        })}
      </div>

      <h2>So sammelst du XP</h2>
      <ul>
        <li>+5 XP je richtig gelöster Aufgabe (+2 bei der Wiederholung)</li>
        <li>+20 XP für jeden abgeschlossenen Kapitelschritt</li>
        <li>+100 XP für den bestandenen Kapiteltest</li>
        <li>+50 XP für jedes gespeicherte KI-Feedback zu einem eigenen Text</li>
      </ul>

      <footer className="fusszeile">
        <p>Dein Lernstand ist nur in diesem Browser gespeichert.</p>
        <button className="link-knopf" onClick={() => { if (confirm('Gesamten Lernstand löschen? XP, Abzeichen und Verlauf gehen verloren.')) zuruecksetzen(); }}>Lernstand zurücksetzen</button>
      </footer>
    </div>
  );
}
