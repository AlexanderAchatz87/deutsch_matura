import type { Aufgabe, AufgabeLuecke, Kapitel } from '../types';
import { auswahl, mischen } from '../lib/zufall';

// Grundlage: amtliches Regelwerk (Rat für deutsche Rechtschreibung) und Österreichisches Wörterbuch.

const abschnitte: Kapitel['abschnitte'] = [
  {
    id: 'ueberblick',
    titel: 'Rechtschreibung bei der Matura',
    text: 'Rechtschreibung gehört zur **normativen Sprachrichtigkeit** – neben Zeichensetzung und Grammatik. Gezählt wird alles, was das amtliche Regelwerk regelt: auch das/dass, Groß- und Kleinschreibung oder Getrennt- und Zusammenschreibung.\n\nDie gute Nachricht: Bei der Matura darfst du ein **Wörterbuch** verwenden. Wer es gezielt einsetzt, spart sich viele Fehler.',
    tabelle: {
      kopf: ['Das gilt bei der Matura', 'Beispiel'],
      zeilen: [
        ['Norm ist das österreichische Standarddeutsch.', 'Jänner, heuer, Paradeiser, Topfen, Matura'],
        ['In Österreich schreibt man ß (anders als in der Schweiz).', 'Straße, groß, weiß'],
        ['Sind zwei Schreibungen erlaubt, ist beides richtig.', 'sodass / so dass, aufgrund / auf Grund, kennenlernen / kennen lernen'],
      ],
    },
    merke: '**Wörterbuch-Strategie:** Mach beim Schreiben bei unsicheren Wörtern einen kleinen Punkt am Rand und schlag sie erst am Ende nach. So verlierst du beim Schreiben nicht den Faden.',
  },
  {
    id: 'das-dass',
    titel: 'das oder dass?',
    text: '**das** ist ein Artikel (das Werkstück) oder ein Pronomen (das Werkstück, das ich gefräst habe; das stimmt). **dass** ist eine Konjunktion und leitet einen Nebensatz ein – davor steht immer ein Komma.\n\n**Ersatzprobe:** Kannst du das Wort durch *dieses*, *jenes* oder *welches* ersetzen, schreibst du *das*. Sonst *dass*.',
    beispiele: [
      ['Das Protokoll liegt auf dem Tisch.', 'Artikel → dieses Protokoll'],
      ['Das Werkstück, das du gedreht hast, passt genau.', 'Relativpronomen → welches du gedreht hast'],
      ['Ich hoffe, dass du pünktlich kommst.', 'Konjunktion – „welches“ passt nicht'],
      ['Dass die Lehre unterschätzt wird, ärgert mich.', 'Konjunktion am Satzanfang'],
    ],
    achtung: ['Der Autor meint, das die Lehre unterschätzt wird.', 'Der Autor meint, dass die Lehre unterschätzt wird.'],
    merke: 'Gerade in **Zusammenfassung** und **Textanalyse** schreibst du oft „Der Autor betont, dass …“. Hier passiert der Fehler am häufigsten.',
  },
  {
    id: 'gross-nomen',
    titel: 'Großschreibung: Nomen und Nominalisierungen',
    text: 'Nomen schreibst du groß. Auch **Verben und Adjektive werden zu Nomen**, wenn ein Begleiter davorsteht. Achte auf diese **Signalwörter**:\n– Artikel: *das* Lesen, *ein* Neues\n– Präposition + Artikel: *beim* Schweißen, *zum* Lernen, *im* Allgemeinen, *am* Ende\n– Pronomen: *dein* Lachen, *unser* Bestes\n– Mengenwörter: *etwas* Neues, *nichts* Besonderes, *viel* Gutes, *alles* Gute, *wenig* Neues',
    beispiele: [
      ['Beim Fräsen trägst du eine Schutzbrille.', 'beim = bei dem'],
      ['Das Lernen fällt mir am Abend leichter.', 'das Lernen, am Abend'],
      ['Ich habe heute etwas Neues gelernt.', 'etwas + Adjektiv'],
      ['Im Folgenden begründe ich meine Meinung.', 'feste Wendung: im Folgenden, im Allgemeinen, des Weiteren, als Erstes'],
    ],
    achtung: ['Ich wünsche dir alles gute.', 'Ich wünsche dir alles Gute.'],
  },
  {
    id: 'gross-zeit',
    titel: 'Tageszeiten, Wochentage und Anrede',
    tabelle: {
      kopf: ['Groß', 'Klein'],
      zeilen: [
        ['der **Abend**, am **Abend**, heute **Abend**, gestern **Nacht**', 'morgen, heute, gestern (als Zeitangabe): *Wir sehen uns morgen.*'],
        ['der **Montag**, am **Montagabend**', 'Wörter mit -s: **abends**, **montags**, **nachts**, **morgens**'],
        ['Höflichkeitsanrede: **Sie, Ihnen, Ihr, Ihre**', 'du, dich, dein – im Brief darfst du sie auch großschreiben'],
        ['Ableitungen von Orten auf -er: **Wiener** Schnitzel, **Grazer** Altstadt', 'Adjektive auf -isch: **österreichisch**, **steirisch**'],
      ],
    },
    merke: 'Im Leserbrief sprichst du den Verfasser oder die Redaktion mit **Sie** an: *Sie schreiben in Ihrem Kommentar …* Ein kleines *sie* wäre hier ein Fehler – und ändert sogar die Bedeutung.',
  },
  {
    id: 'klein',
    titel: 'Was klein bleibt',
    text: '– **Superlative mit „am“:** am besten, am schnellsten (Frage: *Wie?*)\n– **ein bisschen, ein paar** (= einige): *ein paar Minuten* – aber *ein Paar Schuhe* (= zwei)\n– **Mengen- und Zahlwörter:** viele, die meisten, die beiden, alle\n– **Zeitangaben** auf -s und Adverbien: abends, montags, heute, morgen\n– **Feste Verbindungen mit Verben:** es tut mir leid, mir ist angst\n– **Adjektive vor Nomen** bleiben klein, auch wenn das Nomen weiter hinten steht: *ein neues, sehr genaues Messgerät*',
    achtung: ['Es tut mir Leid.', 'Es tut mir leid.'],
  },
  {
    id: 's-laute',
    titel: 's, ss oder ß?',
    text: '– **ß** nach **langem Vokal** oder **Doppellaut** (ei, au, eu, äu): Straße, groß, heißen, außen, Grüße\n– **ss** nach **kurzem Vokal**: Fluss, muss, Schloss, dass, wissen\n– **s** in vielen kurzen Wörtern und Endungen: Bus, Kenntnis (aber: Kenntnisse), Ergebnis\n\nIn einer Wortfamilie kann sich die Schreibung ändern, weil sich die Länge des Vokals ändert: flie**ß**en – flo**ss** – Flu**ss**, bei**ß**en – bi**ss**, wi**ss**en – er wei**ß**.',
    beispiele: [
      ['Die Grüße, die Straße, der Fuß', 'langer Vokal → ß'],
      ['Der Fluss, das Schloss, er muss', 'kurzer Vokal → ss'],
      ['Ich weiß, dass er es wissen muss.', 'weiß (lang), dass/wissen/muss (kurz)'],
    ],
    achtung: ['Mit freundlichen Grüssen', 'Mit freundlichen Grüßen'],
    merke: '„Fluß“, „muß“ oder „daß“ sind alte Schreibungen von vor 1996 – heute falsch.',
  },
  {
    id: 'getrennt-zusammen',
    titel: 'Getrennt oder zusammen?',
    text: '**Zusammensetzungen aus Nomen** schreibst du immer zusammen: Lehrlingsausbildung, Prüfprotokoll, Werkzeugmaschine. Ein Leerzeichen dazwischen („Lehrlings Ausbildung“) ist ein Fehler.\n\n**Bindestrich** bei Ziffern und Abkürzungen: 3-mal, 18-jährig, der 18-Jährige, CNC-Fräse, E-Mail.\n\n**Verb + Verb** und meist auch **Nomen + Verb** schreibst du getrennt: spazieren gehen, Rad fahren, Angst haben. Einige Verbindungen werden aber zusammengeschrieben: teilnehmen, stattfinden, leidtun, eislaufen.\n\n**Immer getrennt:** gar nicht, gar kein, zu Ende, zu viel, wie viel, so viel.\n**Immer zusammen:** irgendetwas, irgendwann, zurzeit (= derzeit), infolgedessen.',
    beispiele: [
      ['Die Lehrlingsausbildung dauert dreieinhalb Jahre.', 'Nomen + Nomen'],
      ['Der 18-Jährige hat dreimal gewonnen.', 'Bindestrich mit Ziffer; „dreimal“ in Buchstaben zusammen'],
      ['Das interessiert mich gar nicht.', 'immer getrennt'],
      ['Zurzeit suchen viele Betriebe Lehrlinge.', 'zurzeit = derzeit'],
    ],
    achtung: ['Die Prüfung ist zuende.', 'Die Prüfung ist zu Ende.'],
  },
  {
    id: 'verwechslung',
    titel: 'Verwechslungsgefahr',
    tabelle: {
      kopf: ['Wort', 'Bedeutung', 'Beispiel'],
      zeilen: [
        ['**seit** / **seid**', 'Zeitpunkt / Verbform von „sein“', '*Seit* Montag läuft die Anlage. – Ihr *seid* pünktlich.'],
        ['**wider** / **wieder**', 'gegen / noch einmal', '*Widerspruch*, *widerspiegeln* – *wiederholen*, *wiedersehen*'],
        ['**tot** / **Tod**', 'Adjektiv / Nomen', 'Der Akku ist *tot*. – der *Tod*; verstärkend: *todmüde*, *todsicher*'],
        ['**end-** / **ent-**', 'vom Wort „Ende“ / Vorsilbe', '*endlich*, *endgültig* – *entscheiden*, *Entwicklung*'],
        ['**den** / **denn**', 'Artikel / Konjunktion', 'Hast du *den* Plan? – Ich lerne, *denn* die Matura naht.'],
        ['**wen** / **wenn**', 'Fragewort / Konjunktion', '*Wen* hast du gefragt? – *Wenn* es regnet, …'],
        ['**Stadt** / **statt**', 'Ort / anstelle', 'die *Stadt* Linz – *statt* zu lernen'],
        ['**viel** / **fiel**', 'Menge / von „fallen“', '*viel* Arbeit – Das Werkzeug *fiel* zu Boden.'],
      ],
    },
  },
  {
    id: 'fremdwoerter',
    titel: 'Fremdwörter und Problemwörter',
    text: 'Diese Wörter werden bei Matura-Texten besonders oft falsch geschrieben. Viele davon brauchst du beim Argumentieren immer wieder.',
    tabelle: {
      kopf: ['falsch', 'richtig', 'Merkhilfe'],
      zeilen: [
        ['Standart', '**Standard**', 'mit d am Ende'],
        ['seperat', '**separat**', 'lateinisch *separare* – nach dem p kommt ein a'],
        ['Vorraussetzung', '**Voraussetzung**', 'voraus = vor + aus, nur ein r'],
        ['nähmlich, ziehmlich', '**nämlich, ziemlich**', 'kein Dehnungs-h'],
        ['Maschiene', '**Maschine**', 'kein ie'],
        ['Ingeneur', '**Ingenieur**', 'In-ge-ni-eur'],
        ['Rythmus', '**Rhythmus**', 'zwei h: Rh-y-th-mus'],
        ['Packet', '**Paket**', 'kein ck'],
        ['Reperatur', '**Reparatur**', 'reparieren'],
        ['Agression', '**Aggression**', 'zwei g, zwei s'],
        ['Tolleranz', '**Toleranz**', 'ein l; -anz wie Akzeptanz, Distanz'],
        ['wiederspiegeln, Wiederspruch', '**widerspiegeln, Widerspruch**', 'wider = gegen'],
        ['entgültig', '**endgültig**', 'von „Ende“'],
        ['Atmossphäre', '**Atmosphäre**', 'At-mo-sphä-re'],
      ],
    },
  },
  {
    id: 'top',
    titel: 'Die häufigsten Rechtschreibfehler',
    text: '– **das/dass** verwechselt\n– **Nominalisierungen** kleingeschrieben: beim lernen → beim **L**ernen\n– **Höflichkeitsanrede** kleingeschrieben: ihnen → **I**hnen\n– **ss/ß** verwechselt: Grüsse → Grü**ß**e, weis → wei**ß**\n– **Zusammensetzungen** getrennt: Lehrlings Ausbildung → Lehrlingsausbildung\n– **gar nicht, zu Ende** zusammengeschrieben\n– **wider/wieder** und **seit/seid** verwechselt\n– Problemwörter wie Standard, separat, Voraussetzung',
  },
  {
    id: 'checkliste',
    titel: 'Checkliste vor der Abgabe',
    text: '– Jedes **dass** geprüft (Ersatzprobe mit *welches*)?\n– Nach *beim, zum, das, etwas, nichts, alles* großgeschrieben?\n– *Sie, Ihnen, Ihr* in der Anrede groß?\n– Tageszeiten: *am Abend*, aber *abends*?\n– ss/ß nach kurzem bzw. langem Vokal?\n– Zusammensetzungen ohne Leerzeichen?\n– Unsichere Wörter im **Wörterbuch** nachgeschlagen?',
  },
];

const l = (id: string, text: string, regel: string, erklaerung?: string): AufgabeLuecke => ({
  id, typ: 'luecke', frage: 'Wähle die richtige Schreibung.', text, regel, erklaerung,
});

/** Schnelltraining: je Satz eine oder zwei Lücken, die erste Option ist richtig. */
const training: AufgabeLuecke[] = [
  // das/dass
  l('r01', 'Ich hoffe, [dass|das] die Prüfung gut läuft.', 'das-dass', 'Konjunktion – „welches“ passt nicht.'),
  l('r02', 'Das Werkstück, [das|dass] du gefräst hast, passt genau.', 'das-dass', 'Relativpronomen: „welches du gefräst hast“.'),
  l('r03', '[Dass|Das] die Maschine ausfällt, hat niemand erwartet.', 'das-dass', 'Konjunktion am Satzanfang.'),
  l('r04', 'Der Autor betont, [dass|das] die Lehre unterschätzt wird.', 'das-dass'),
  l('r05', 'Ist [das|dass] dein Messschieber?', 'das-dass', '„Ist dieses dein Messschieber?“ – Pronomen.'),
  l('r06', 'Es ist wichtig, [dass|das] [das|dass] Protokoll vollständig ist.', 'das-dass'),
  // Nominalisierungen
  l('r07', 'Beim [Schweißen|schweißen] trägst du immer Schutzkleidung.', 'gross-nomen', '„beim“ macht das Verb zum Nomen.'),
  l('r08', 'Das ist nichts [Besonderes|besonderes].', 'gross-nomen', '„nichts“ + Adjektiv → Nomen.'),
  l('r09', 'Ich wünsche dir alles [Gute|gute] zur Prüfung.', 'gross-nomen'),
  l('r10', 'Ich habe heute etwas [Neues|neues] gelernt.', 'gross-nomen'),
  l('r11', 'Im [Folgenden|folgenden] begründe ich meine Meinung.', 'gross-nomen', 'Feste Wendung mit „im“.'),
  l('r12', 'Des [Weiteren|weiteren] fehlt ein Beispiel.', 'gross-nomen'),
  l('r13', 'Als [Erstes|erstes] liest du die Aufgabe genau.', 'gross-nomen'),
  l('r14', 'Das [Lernen|lernen] neben der Arbeit ist anstrengend.', 'gross-nomen'),
  l('r15', 'Zum [Messen|messen] verwenden wir eine Bügelmessschraube.', 'gross-nomen'),
  l('r16', 'Im [Allgemeinen|allgemeinen] läuft die Ausbildung gut.', 'gross-nomen'),
  // Zeit und Anrede
  l('r17', 'Wir treffen uns heute [Abend|abend] zum Lernen.', 'gross-zeit', '„heute Abend“ – die Tageszeit ist ein Nomen.'),
  l('r18', 'Ich arbeite [abends|Abends] an meinen Texten.', 'gross-zeit', 'Zeitangaben auf -s schreibt man klein.'),
  l('r19', 'Am [Montagabend|montagabend|Montag Abend] ist Deutschkurs.', 'gross-zeit'),
  l('r20', 'Wir sehen uns [morgen|Morgen] in der Werkstatt.', 'gross-zeit', '„morgen“ als Zeitangabe (Adverb) klein.'),
  l('r21', 'Sehr geehrter Herr Lindner, in [Ihrem|ihrem] Kommentar schreiben [Sie|sie], …', 'gross-zeit', 'Höflichkeitsanrede groß.'),
  l('r22', 'Ich habe [montags|Montags] Berufsschule.', 'gross-zeit', 'Zeitangaben auf -s schreibt man klein.'),
  // klein
  l('r23', 'Mit dieser Methode lernst du am [besten|Besten].', 'klein', 'Superlativ mit „am“ (Wie?) → klein.'),
  l('r24', 'Ich brauche noch ein [paar|Paar] Minuten.', 'klein', '„ein paar“ = einige.'),
  l('r25', 'Ich habe ein neues [Paar|paar] Arbeitsschuhe.', 'klein', '„ein Paar“ = zwei zusammengehörende Dinge.'),
  l('r26', 'Das tut mir [leid|Leid].', 'klein'),
  l('r27', 'Die [meisten|Meisten] Lehrlinge bestehen die Prüfung.', 'klein'),
  l('r28', 'Ein [bisschen|bißchen|Bisschen] Übung hilft.', 'klein'),
  // s-Laute
  l('r29', 'Die [Straße|Strasse] ist wegen Bauarbeiten gesperrt.', 's-laute', 'Langes a → ß. In Österreich schreibt man ß.'),
  l('r30', 'Der [Fluss|Fluß] tritt über die Ufer.', 's-laute', 'Kurzes u → ss; „Fluß“ ist die alte Schreibung.'),
  l('r31', 'Die Oberfläche ist noch [heiß|heiss].', 's-laute'),
  l('r32', 'Ich [weiß|weis|weiss] die Antwort.', 's-laute', 'Langer Doppellaut ei → ß.'),
  l('r33', 'Wir [müssen|müßen] pünktlich sein.', 's-laute'),
  l('r34', 'Das [Schloss|Schloß] am Spind klemmt.', 's-laute'),
  l('r35', 'Mit freundlichen [Grüßen|Grüssen]', 's-laute'),
  l('r36', 'Er [genießt|geniesst] die Pause.', 's-laute'),
  l('r37', 'Das [Ergebnis|Ergebniss] der Messung ist eindeutig.', 's-laute', '-nis mit einem s (Plural: Ergebnisse).'),
  // Verwechslung
  l('r38', '[Seit|Seid] Montag läuft die neue Anlage.', 'verwechslung'),
  l('r39', 'Ihr [seid|seit] heute pünktlich.', 'verwechslung'),
  l('r40', 'Der Text spiegelt die Meinung vieler [wider|wieder].', 'verwechslung', '„widerspiegeln“ – wider = gegen (zurück).'),
  l('r41', 'Das [widerspricht|wiederspricht] den Fakten.', 'verwechslung'),
  l('r42', 'Bitte [wiederhole|widerhole] die Messung.', 'verwechslung', 'wiederholen = noch einmal.'),
  l('r43', 'Nach der Nachtschicht war ich [todmüde|totmüde].', 'verwechslung', 'Verstärkend „tod-“: todmüde, todernst, todsicher.'),
  l('r44', 'Der Akku ist [tot|tod].', 'verwechslung'),
  l('r45', 'Die Entscheidung ist [endgültig|entgültig].', 'verwechslung'),
  l('r46', 'Ich lerne viel, [denn|den] die Matura naht.', 'verwechslung'),
  l('r47', '[Statt|Stadt] zu lernen, scrollte er durch sein Handy.', 'verwechslung'),
  // Getrennt/zusammen
  l('r48', 'Ich bin [gar nicht|garnicht] müde.', 'getrennt-zusammen'),
  l('r49', 'Die Schicht ist um sechs [zu Ende|zuende].', 'getrennt-zusammen'),
  l('r50', 'Die [Lehrlingsausbildung|Lehrlings Ausbildung] dauert dreieinhalb Jahre.', 'getrennt-zusammen'),
  l('r51', 'Ich habe es dir schon [dreimal|drei mal] erklärt.', 'getrennt-zusammen'),
  l('r52', 'Die [18-Jährigen|18jährigen|18 Jährigen] dürfen Überstunden machen.', 'getrennt-zusammen'),
  l('r53', 'Die neue [CNC-Fräse|CNC Fräse] ist angekommen.', 'getrennt-zusammen'),
  l('r54', '[Zurzeit|Zur Zeit] suchen viele Betriebe Lehrlinge.', 'getrennt-zusammen', 'zurzeit = derzeit.'),
  l('r55', 'Am Freitag findet die Prüfung [statt|Statt].', 'getrennt-zusammen', '„stattfinden“ – im Satz getrennt: findet … statt.'),
  // Problemwörter
  l('r56', 'Das ist bei uns längst [Standard|Standart].', 'fremdwoerter'),
  l('r57', 'Die Teile werden [separat|seperat] verpackt.', 'fremdwoerter'),
  l('r58', 'Eine gute [Voraussetzung|Vorraussetzung] ist Pünktlichkeit.', 'fremdwoerter'),
  l('r59', 'Ich komme später, ich muss [nämlich|nähmlich] noch arbeiten.', 'fremdwoerter'),
  l('r60', 'Die [Maschine|Maschiene] läuft wieder.', 'fremdwoerter'),
  l('r61', 'Sie will später [Ingenieurin|Ingeneurin] werden.', 'fremdwoerter'),
  l('r62', 'Das [Paket|Packet] mit den Ersatzteilen ist da.', 'fremdwoerter'),
  l('r63', 'Die [Reparatur|Reperatur] dauert zwei Tage.', 'fremdwoerter'),
  l('r64', 'Die [Toleranz|Tolleranz] beträgt plus/minus zwei Hundertstel.', 'fremdwoerter'),
  l('r65', 'Im Team herrscht eine gute [Atmosphäre|Atmossphäre].', 'fremdwoerter'),
  l('r66', 'Ohne festen [Rhythmus|Rythmus] fällt das Lernen schwer.', 'fremdwoerter'),
];

const uebungen: Aufgabe[] = [
  {
    id: 'ru01', typ: 'mc', regel: 'das-dass',
    frage: 'In welchem Satz ist *das/dass* richtig?',
    optionen: ['Der Autor meint, dass die Lehre an Ansehen gewinnt.', 'Der Autor meint, das die Lehre an Ansehen gewinnt.', 'Das Werkzeug, dass du suchst, liegt hier.', 'Ich glaube, das das stimmt.'],
    loesung: 0,
  },
  {
    id: 'ru02', typ: 'kategorien', regel: 'gross-nomen',
    frage: 'Groß oder klein? Ordne das markierte Wort zu.',
    kategorien: ['groß', 'klein'],
    elemente: [['beim (l)ernen', 0], ['etwas (s)chönes', 0], ['am (b)esten', 1], ['heute (a)bend', 0], ['(a)bends', 1], ['ein (b)isschen', 1], ['alles (g)ute', 0], ['im (a)llgemeinen', 0], ['es tut mir (l)eid', 1], ['in (i)hrem Kommentar (Anrede)', 0]],
  },
  {
    id: 'ru03', typ: 'kategorien', regel: 's-laute',
    frage: 'ss oder ß?',
    kategorien: ['ss', 'ß'],
    elemente: [['Flu…', 0], ['Stra…e', 1], ['wi…en', 0], ['er wei…', 1], ['Grü…e', 1], ['Schlo…', 0], ['drau…en', 1], ['bi…chen', 0]],
    erklaerung: 'Nach kurzem Vokal ss, nach langem Vokal oder Doppellaut ß.',
  },
  {
    id: 'ru04', typ: 'text', regel: 'fremdwoerter', exakt: true,
    frage: 'Schreib das Wort richtig: *Vorraussetzung*', loesungen: ['Voraussetzung'], platzhalter: 'richtige Schreibung',
  },
  {
    id: 'ru05', typ: 'text', regel: 'fremdwoerter', exakt: true,
    frage: 'Schreib das Wort richtig: *Standart*', loesungen: ['Standard'], platzhalter: 'richtige Schreibung',
  },
  {
    id: 'ru06', typ: 'text', regel: 'fremdwoerter', exakt: true,
    frage: 'Schreib das Wort richtig: *seperat*', loesungen: ['separat'], platzhalter: 'richtige Schreibung',
  },
  {
    id: 'ru07', typ: 'text', regel: 'fremdwoerter', exakt: true,
    frage: 'Schreib das Wort richtig: *Rythmus*', loesungen: ['Rhythmus'], platzhalter: 'richtige Schreibung',
  },
  {
    id: 'ru08', typ: 'zuordnen', regel: 'verwechslung',
    frage: 'Ordne jedem Wort die passende Bedeutung zu.',
    paare: [['seit', 'Zeitpunkt (seit Montag)'], ['seid', 'Form von „sein“ (ihr …)'], ['wider', 'gegen'], ['wieder', 'noch einmal'], ['denn', 'Begründung (weil)'], ['den', 'Artikel']],
  },
  {
    id: 'ru09', typ: 'mehrfach', regel: 'getrennt-zusammen',
    frage: 'Welche Schreibungen sind richtig? (Mehrere richtig)',
    optionen: ['gar nicht', 'zu Ende', 'Lehrlingsausbildung', 'CNC-Fräse', 'garnicht', 'zuende', 'Lehrlings Ausbildung'],
    loesungen: [0, 1, 2, 3],
  },
  {
    id: 'ru10', typ: 'luecke', regel: 'das-dass',
    frage: 'Ergänze *das* oder *dass*.',
    text: 'Der Bericht zeigt, [dass|das] viele Betriebe Lehrlinge suchen. [Das|Dass] Problem, [das|dass] dahinter steckt, ist bekannt. Trotzdem glauben viele, [dass|das] sich [das|dass] von selbst löst.',
  },
  {
    id: 'ru11', typ: 'luecke', regel: 'gross-zeit',
    frage: 'Groß oder klein?',
    text: 'Am [Abend|abend] lerne ich, [morgens|Morgens] arbeite ich. Heute [Nachmittag|nachmittag] habe ich frei, und [morgen|Morgen] schreibe ich die Schularbeit.',
  },
  {
    id: 'ru12', typ: 'mc', regel: 'gross-zeit',
    frage: 'Welcher Satz aus einem Leserbrief ist richtig geschrieben?',
    optionen: ['In Ihrem Kommentar schreiben Sie, dass Lehrlinge kein Handy brauchen.', 'In ihrem Kommentar schreiben sie, dass Lehrlinge kein Handy brauchen.', 'In Ihrem Kommentar schreiben sie, das Lehrlinge kein Handy brauchen.', 'In ihrem Kommentar schreiben Sie, dass Lehrlinge kein Handy brauchen.'],
    loesung: 0,
    erklaerung: 'Wenn du den Verfasser direkt ansprichst, schreibst du *Sie* und *Ihr* groß.',
  },
  {
    id: 'ru13', typ: 'mc', regel: 'klein',
    frage: 'Welcher Satz ist richtig?',
    optionen: ['Wer am besten vorbereitet ist, hat am wenigsten Stress.', 'Wer am Besten vorbereitet ist, hat am Wenigsten Stress.', 'Wer am besten vorbereitet ist, hat am Wenigsten Stress.', 'Wer am Besten vorbereitet ist, hat am wenigsten Stress.'],
    loesung: 0,
  },
  {
    id: 'ru14', typ: 'kategorien', regel: 'verwechslung',
    frage: '*end-* oder *ent-*?',
    kategorien: ['end-', 'ent-'],
    elemente: [['…lich', 0], ['…gültig', 0], ['…scheiden', 1], ['…wickeln', 1], ['…los', 0], ['…täuscht', 1], ['…spurt', 0], ['…lassen', 1]],
    erklaerung: '„end-“ nur, wenn das Wort mit „Ende“ zusammenhängt.',
  },
  {
    id: 'ru15', typ: 'mc', regel: 'ueberblick',
    frage: 'Welche Aussage über die Rechtschreibung bei der Matura stimmt?',
    optionen: ['Austriazismen wie „Jänner“ oder „heuer“ sind richtig.', '„Jänner“ wird als Fehler gewertet, weil es nicht im Duden steht.', 'Ein Wörterbuch ist bei der Matura nicht erlaubt.', 'In Österreich schreibt man statt ß immer ss.'],
    loesung: 0,
  },
  {
    id: 'ru16', typ: 'text', regel: 'gross-nomen', exakt: true,
    frage: 'Schreib richtig: *beim schweißen*', loesungen: ['beim Schweißen'], platzhalter: 'zwei Wörter',
  },
  {
    id: 'ru17', typ: 'text', regel: 's-laute', exakt: true,
    frage: 'Schreib richtig: *Mit freundlichen Grüssen*', loesungen: ['Mit freundlichen Grüßen'], platzhalter: 'Grußformel',
  },
  {
    id: 'ru18', typ: 'mehrfach', regel: 'fremdwoerter',
    frage: 'Welche Wörter sind **falsch** geschrieben? (Mehrere richtig)',
    optionen: ['Maschiene', 'Reperatur', 'Aggression', 'Toleranz', 'nähmlich', 'Rhythmus'],
    loesungen: [0, 1, 4],
  },
  {
    id: 'ru19', typ: 'mc', regel: 'das-dass',
    frage: 'Woran erkennst du, dass du *das* schreiben musst?',
    optionen: ['Ich kann es durch „dieses“ oder „welches“ ersetzen.', 'Davor steht ein Komma.', 'Es steht am Satzanfang.', 'Danach folgt ein Verb.'],
    loesung: 0,
    erklaerung: 'Ein Komma steht auch vor dem Relativpronomen „das“ – das Komma allein hilft also nicht.',
  },
  {
    id: 'ru20', typ: 'luecke', regel: 'getrennt-zusammen',
    frage: 'Getrennt oder zusammen?',
    text: 'Das war mir [zu viel|zuviel]. [Irgendetwas|Irgend etwas] stimmt mit der Messung nicht, aber ich weiß [gar nicht|garnicht], was.',
  },
];

const korrektur: Kapitel['korrektur'] = [
  {
    id: 'rf01', typ: 'fehler', regel: 'gross-nomen',
    frage: 'Textkorrektur: Bericht für die Betriebszeitung',
    text: 'Am vergangenen {freitag|Freitag|Wochentage sind Nomen – groß.} fand in unserem Betrieb der Tag der offenen Tür statt. Viele Besucher schauten beim {fräsen|Fräsen|„beim“ (= bei dem) macht das Verb zum Nomen.} und Schweißen zu. Besonders die neue {Roboter Anlage|Roboteranlage|Zusammensetzungen aus Nomen schreibt man zusammen.} war ein Publikumsmagnet. Unser Ausbildner erklärte, {das|dass|Konjunktion „dass“ – „welches“ passt nicht.} die Lehre mit Matura immer beliebter wird. Für viele Jugendliche ist sie {nähmlich|nämlich|„nämlich“ ohne h.} eine gute {Vorraussetzung|Voraussetzung|„voraus“ hat nur ein r.} für eine Karriere in der Technik. Am {abend|Abend|Nach „am“ ist „Abend“ ein Nomen.} gab es noch etwas {kleines|Kleines|Nach „etwas“ wird das Adjektiv zum Nomen.} zu essen.',
  },
  {
    id: 'rf02', typ: 'fehler', regel: 'gross-zeit',
    frage: 'Textkorrektur: E-Mail an die Berufsschule',
    text: 'Sehr geehrte Frau Mayer, leider kann ich {ihnen|Ihnen|Die Höflichkeitsanrede schreibt man groß.} die Unterlagen erst {Morgen|morgen|„morgen“ als Zeitangabe klein.} schicken. {Seid|Seit|„seit“ = Zeitpunkt; „seid“ = ihr seid.} Montag ist unser Drucker kaputt. Ich {weis|weiß|„wissen“: ich weiß – nach dem Doppellaut ei steht ß.} natürlich, {das|dass|Konjunktion „dass“.} die Abgabe am Freitag ist. Es tut mir {Leid.|leid.|„leidtun“: es tut mir leid – klein.} Mit freundlichen {Grüssen|Grüßen|Langes ü → ß.} Lukas',
  },
  {
    id: 'rf03', typ: 'fehler', regel: 'getrennt-zusammen',
    frage: 'Textkorrektur: Kommentar',
    text: 'Die Diskussion über die {vier Tage Woche|Viertagewoche|Zusammensetzung: zusammen (oder mit Bindestrichen: Vier-Tage-Woche).} wird {garnicht|gar nicht|„gar nicht“ schreibt man immer getrennt.} sachlich geführt. Dabei ist sie in manchen Firmen längst {Standart.|Standard.|„Standard“ endet auf -d.} Natürlich müssen die Schichten {seperat|separat|Lateinisch „separare“ – nach dem p kommt ein a.} geplant werden. Wer das Modell aber ablehnt, {wiederspricht|widerspricht|„wider“ = gegen.} den Wünschen vieler Fachkräfte. {Zur Zeit|Zurzeit|„zurzeit“ (= derzeit) schreibt man zusammen.} suchen fast alle Betriebe Personal. Ob sich das Modell {entgültig|endgültig|„endgültig“ kommt von „Ende“.} durchsetzt, wird sich zeigen.',
  },
  {
    id: 'rf04', typ: 'fehler', regel: 'das-dass',
    frage: 'Textkorrektur: Zusammenfassung',
    text: 'Der Autor beschreibt, {das|dass|Konjunktion „dass“ – typischer Fehler in der Zusammenfassung.} viele Lehrlinge unter Druck stehen. Besonders das {lernen|Lernen|„das“ als Artikel macht das Verb zum Nomen.} für die Matura neben der Arbeit sei {anstrengent.|anstrengend.|Partizip von „anstrengen“: anstrengen + d.} Viele Jugendliche hätten {Abends|abends|Zeitangaben auf -s schreibt man klein.} kaum noch Energie. Ein Ausbildner betont, wie wichtig ein fester {Rythmus|Rhythmus|„Rhythmus“ hat zwei h.} sei. Außerdem fordert der Autor mehr {Akzeptans|Akzeptanz|-anz wie Toleranz oder Distanz.} für die Doppelbelastung. Am {ende|Ende|„am Ende“ – Nomen.} hält er fest, gut ausgebildete Fachkräfte seien das {grösste|größte|Langes ö → ß (groß, größer, am größten).} Kapital eines Betriebs.',
  },
];

export const rechtschreibung: Kapitel = {
  id: 'rechtschreibung',
  titel: 'Rechtschreibung',
  kurz: 'das/dass, Groß- und Kleinschreibung, s-Laute, Getrennt- und Zusammenschreibung',
  abzeichen: { symbol: '📖', name: 'Rechtschreib-Ass' },
  lernziel: 'Du unterscheidest das und dass sicher, erkennst Nominalisierungen, schreibst Tageszeiten und Anrede richtig, setzt s, ss und ß korrekt, weißt, was getrennt und zusammen geschrieben wird, und kennst die typischen Problemwörter.',
  abschnitte,
  uebungen,
  training: {
    titel: 'Schreib-Training',
    info: 'richtige Schreibung wählen',
    text: 'Wähle in jedem Satz die richtige Schreibung – von das/dass über ss/ß bis zu den Problemwörtern.',
    pool: training,
  },
  korrektur,
  korrekturHinweis: 'Tippe alle falsch geschriebenen Wörter an – Groß- und Kleinschreibung, das/dass, s-Laute, Getrennt- und Zusammenschreibung.',
  schreibaufgabe: 'zusammenfassung-ki',
  schreibHinweis: 'In der **Zusammenfassung** schreibst du alles in eigenen Worten – ideal, um deine Rechtschreibung zu prüfen. Achte besonders auf **dass** nach Redeeinleitungen („Die Autorin betont, dass …“) und auf Fachwörter.',
  testMinuten: 12,
  test: () => mischen([
    ...auswahl(training, 6),
    ...auswahl(uebungen, 6),
    ...auswahl(korrektur, 1),
  ]),
};
