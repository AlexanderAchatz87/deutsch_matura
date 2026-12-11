import { useEffect } from 'react';
import { useRoute, gehe } from './lib/route';
import { useFortschritt, serie, ABZEICHEN } from './lib/fortschritt';
import { kapitel, KAPITEL } from './content/kurs';
import { Start } from './components/Start';
import { KapitelAnsicht } from './components/Kapitel';
import { Werkstatt } from './components/Werkstatt';
import { Matura } from './components/Matura';
import { Erfolge } from './components/Erfolge';

export function App() {
  const r = useRoute();
  const { stand, neu, neuGesehen } = useFortschritt();
  const seite = r[0] ?? 'start';

  useEffect(() => { document.querySelector('.seite, .inhalt')?.scrollTo(0, 0); }, [r.join('/')]);
  useEffect(() => {
    if (!neu) return;
    const t = setTimeout(neuGesehen, 4500);
    return () => clearTimeout(t);
  }, [neu, neuGesehen]);

  const k = seite === 'kapitel' ? kapitel(r[1]) : undefined;
  const navi: [string, string, string][] = [['start', 'Kurs', 'Kurs'], ['schreiben', 'Schreibwerkstatt', 'Schreiben'], ['matura', 'Matura-Info', 'Matura'], ['erfolge', 'Erfolge', 'Erfolge']];
  const badge = neu && (ABZEICHEN[neu] ?? (() => { const kk = KAPITEL.find((x) => 'kapitel:' + x.id === neu); return kk && { ...kk.abzeichen, text: `Kapiteltest „${kk.titel}“ bestanden.` }; })());

  return (
    <div className="app">
      <header className="leiste">
        <button className="markenlogo" onClick={() => gehe()}>
          <span className="logo">DM</span>
          <span>Deutsch-Matura</span>
        </button>
        <nav className="navi">
          {navi.map(([id, lang, kurz]) => (
            <button key={id} className={(seite === id || (id === 'start' && seite === 'kapitel')) ? 'aktiv' : ''} onClick={() => gehe(id === 'start' ? '' : id)}><span className="nur-breit">{lang}</span><span className="nur-schmal">{kurz}</span></button>
          ))}
        </nav>
        <button className="statistik" onClick={() => gehe('erfolge')} title="Lernserie und Erfahrungspunkte">
          <span title="Lernserie in Tagen">🔥 {serie(stand.tage)}</span>
          <span title="Erfahrungspunkte">⭐ {stand.xp} XP</span>
        </button>
      </header>
      <main className="hauptbereich">
        {seite === 'kapitel' && k ? <KapitelAnsicht k={k} schritt={r[2]} />
          : seite === 'schreiben' ? <Werkstatt id={r[1]} />
          : seite === 'matura' ? <Matura />
          : seite === 'erfolge' ? <Erfolge />
          : <Start />}
      </main>
      {badge && (
        <div className="toast" role="status" onClick={neuGesehen}>
          <span className="toast-symbol">{badge.symbol}</span>
          <div><strong>Neues Abzeichen: {badge.name}</strong><div>{badge.text}</div></div>
        </div>
      )}
    </div>
  );
}
