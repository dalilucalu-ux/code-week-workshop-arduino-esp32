const steps = [
  { name: 'Start', title: 'Bring deine Ideen zum Leuchten!', lead: 'Erst eine LED. Dann ein Blinklicht. Am Ende schaltet deine Ampel.' },
  { name: 'Material', title: 'Dein Maker-Kit', lead: 'Ein Arduino, LEDs, Widerstände und Kabel. Los geht’s!' },
  { name: 'Arduino IDE', title: 'Board verbinden', lead: 'Öffne die Arduino IDE und wähle dein Board und den USB-Port.' },
  { name: 'LED leuchtet', title: 'Aufgabe 1 · Licht an!', lead: 'Baue den Stromkreis und schreibe deinen ersten Code, damit die LED leuchtet.' },
  { name: 'LED blinkt', title: 'Aufgabe 2 · Blink!', lead: 'Programmiere selbst: an, warten, aus, warten.' },
  { name: 'Zwei LEDs', title: 'Aufgabe 3 · Wechselblinker', lead: 'Plane den Wechsel und schreibe den Code für beide LEDs selbst.' },
  { name: 'Ampel stecken', title: 'Aufgabe 4 · Ampel verkabeln', lead: 'Verbinde Rot, Gelb, Grün und die gemeinsame Masse.' },
  { name: 'Ampel-Code', title: 'Aufgabe 5 · Deine Ampel', lead: 'Programmiere den Ampelablauf selbst: Gelb, Rot, Rot + Gelb und Grün.' },
  { name: 'Ampel-Recherche', title: 'Letzte Aufgabe · Recherchieren & selbst programmieren', lead: 'Finde heraus, wie eine Ampel schaltet, und programmiere den Ablauf selbst.' },
  { name: 'Finale', title: 'Geschafft! Du steuerst Licht.', lead: 'Zeig deinen Wechselblinker und deine selbst programmierte Ampel.' }
];
const publicUrl = 'https://codeweek-recklinghausen-led-ampel.syrupypetal3.chatgpt.site';
const prefix = 'codeweek-re-2026-v4-';
const advancedCode = 'LICHTER-LOS';
const trafficStarter = `const int rledPin = 9;  // Rot
const int yledPin = 8;  // Gelb
const int gledPin = 7;  // Grün

void setup() {
  pinMode(rledPin, OUTPUT);
  pinMode(yledPin, OUTPUT);
  pinMode(gledPin, OUTPUT);
}

void loop() {
  // Schreibe hier die Ampelbefehle selbst
}`;
const trafficSample = `const int rledPin = 9;  // Rot
const int yledPin = 8;  // Gelb
const int gledPin = 7;  // Grün

void setup() {
  pinMode(rledPin, OUTPUT);
  pinMode(yledPin, OUTPUT);
  pinMode(gledPin, OUTPUT);
}

void loop() {
  // Gelb leuchtet 3 Sekunden
  digitalWrite(yledPin, HIGH);
  delay(3000);
  digitalWrite(yledPin, LOW);

  // Rot leuchtet 5 Sekunden
  digitalWrite(rledPin, HIGH);
  delay(5000);
  digitalWrite(rledPin, LOW);

  // Rot und Gelb leuchten gemeinsam 2 Sekunden
  digitalWrite(rledPin, HIGH);
  digitalWrite(yledPin, HIGH);
  delay(2000);
  digitalWrite(rledPin, LOW);
  digitalWrite(yledPin, LOW);

  // Grün leuchtet 5 Sekunden
  digitalWrite(gledPin, HIGH);
  delay(5000);
  digitalWrite(gledPin, LOW);
}`;
const codeStarters = {
  'code-on': `const int ledPin = 8;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // Schreibe hier den Befehl zum Einschalten selbst
}`,
  'code-blink': `const int ledPin = 8;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // LED einschalten
  // Wartezeit
  // LED ausschalten
  // Wartezeit
}`,
  'code-two': `const int ledRot = 8;
const int ledBlau = 9;

void setup() {
  pinMode(ledRot, OUTPUT);
  pinMode(ledBlau, OUTPUT);
}

void loop() {
  // Erste LED einschalten und zweite ausschalten
  // Wartezeit
  // Erste LED ausschalten und zweite einschalten
  // Wartezeit
}`,
  'code-traffic': trafficStarter
};
const codeSolutions = {
  'code-on': `const int ledPin = 8;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
}`,
  'code-blink': `const int ledPin = 8;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000);
  digitalWrite(ledPin, LOW);
  delay(1000);
}`,
  'code-two': `const int ledRot = 8;
const int ledBlau = 9;

void setup() {
  pinMode(ledRot, OUTPUT);
  pinMode(ledBlau, OUTPUT);
}

void loop() {
  digitalWrite(ledRot, HIGH);
  digitalWrite(ledBlau, LOW);
  delay(500);

  digitalWrite(ledRot, LOW);
  digitalWrite(ledBlau, HIGH);
  delay(500);
}`,
  'code-traffic': trafficSample
};
let currentStep = 0;
let completed = [];
let advancedUnlocked = false;
let advancedGateOpen = false;
let gateMessage = '';
let advancedCelebration = false;

const content = document.getElementById('step-content');
const nav = document.getElementById('step-nav');
const announce = document.getElementById('announcer');
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { announce.textContent = 'Browser-Speicher nicht verfügbar.'; }
}
function init() {
  const saved = read(prefix + 'arduino', read('codeweek-re-2026-v3-arduino', []));
  completed = Array.isArray(saved) ? [...new Set(saved.map(i => i === 8 ? 9 : i).filter(i => Number.isInteger(i) && i >= 0 && i < steps.length))] : [];
  try { advancedUnlocked = sessionStorage.getItem(prefix + 'advanced') === 'true'; } catch { advancedUnlocked = false; }
  const match = location.hash.match(/^#schritt-(\d+)$/);
  currentStep = match ? Math.min(steps.length - 1, Number(match[1])) : 0;
  document.body.addEventListener('click', handleClick);
  document.body.addEventListener('input', handleInput);
  document.body.addEventListener('submit', handleSubmit);
  window.addEventListener('hashchange', () => {
    const hash = location.hash.match(/^#schritt-(\d+)$/);
    if (hash) { currentStep = Math.min(steps.length - 1, Number(hash[1])); render(); }
  });
  render();
}
function go(index) {
  if (index < 0 || index >= steps.length) return;
  currentStep = index;
  history.replaceState(null, '', '#schritt-' + index);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function handleClick(event) {
  const stepButton = event.target.closest('[data-step]');
  if (stepButton) { go(Number(stepButton.dataset.step)); return; }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'done') {
    if (!completed.includes(currentStep)) { completed.push(currentStep); save(prefix + 'arduino', completed); }
    if (currentStep < steps.length - 1) go(currentStep + 1); else render();
  } else if (action === 'copy') {
    const field = document.getElementById(event.target.closest('[data-action]').dataset.code);
    const value = field && 'value' in field ? field.value : field?.textContent || '';
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(value).then(() => announce.textContent = 'Code kopiert.').catch(() => announce.textContent = 'Bitte Code markieren und kopieren.');
    else announce.textContent = 'Bitte Code markieren und kopieren.';
  } else if (action === 'advanced-open') {
    if (advancedUnlocked) {
      document.querySelector('.advanced-mode')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    advancedGateOpen = !advancedGateOpen;
    gateMessage = '';
    render();
    if (advancedGateOpen) document.getElementById('advanced-code-input')?.focus();
  }
}
function handleInput(event) {
  if (event.target.matches('[data-code-draft]')) save(prefix + 'draft-arduino-' + event.target.dataset.codeDraft, event.target.value);
  if (event.target.matches('[data-research-field]')) save(prefix + 'research-arduino-' + event.target.dataset.researchField, event.target.value);
}
function handleSubmit(event) {
  if (!event.target.matches('[data-advanced-form]')) return;
  event.preventDefault();
  const entered = document.getElementById('advanced-code-input')?.value.trim().toUpperCase();
  if (entered === advancedCode) {
    advancedUnlocked = true;
    advancedGateOpen = false;
    advancedCelebration = true;
    gateMessage = '';
    try { sessionStorage.setItem(prefix + 'advanced', 'true'); } catch {}
    announce.textContent = 'Advanced-Modus freigeschaltet.';
  } else {
    gateMessage = 'Der Code stimmt noch nicht. Frag die Workshop-Leitung.';
    announce.textContent = gateMessage;
  }
  render();
  if (advancedCelebration) window.setTimeout(() => { advancedCelebration = false; }, 10_000);
}
function render() {
  const done = completed.length;
  document.getElementById('progress-text').textContent = `${done} von ${steps.length} Stationen`;
  const progress = document.getElementById('progress-track');
  progress.setAttribute('aria-valuemax', steps.length);
  progress.setAttribute('aria-valuenow', done);
  document.getElementById('progress-fill').style.width = `${done / steps.length * 100}%`;
  nav.innerHTML = steps.map((step, index) => `<button class="nav-step ${completed.includes(index) ? 'done' : ''}" data-step="${index}" ${index === currentStep ? 'aria-current="step"' : ''}><span class="nav-number">${completed.includes(index) ? '✓' : index + 1}</span><span>${step.name}</span></button>`).join('');
  content.innerHTML = page();
  document.title = steps[currentStep].name + ' · Code Week';
}
function hero() {
  return `<section class="hero"><div class="hero-copy"><p class="eyebrow">CODE WEEK · MAKERLAB</p><h1>Bring deine Ideen <em>zum Leuchten!</em></h1><p>Erst LED. Dann Ampel. Du programmierst das Licht.</p></div><div class="hero-image"><img src="assets/cartoon-makerspace.png" alt="Cartoon mit Mikrocontroller und leuchtenden LEDs"><span class="hero-sticker">LOS GEHT’S!</span></div></section>`;
}
function alertBox(title, text) {
  return `<div class="callout info"><span class="callout-icon" aria-hidden="true">✦</span><div><strong>${title}</strong><p>${text}</p></div></div>`;
}
function page() {
  const step = steps[currentStep];
  const heading = currentStep === 0 ? '' : `<h1 class="step-title">${step.title}</h1><p class="step-lede">${step.lead}</p>`;
  const body = [start, materials, ide, ledOn, ledBlink, twoLeds, trafficWiring, trafficCode, observeTraffic, finish][currentStep]();
  const solution = [3, 4, 5, 7, 8].includes(currentStep) ? `<details class="solution-panel"><summary>Lösung anzeigen</summary><div class="solution-content">${solutionForStep(currentStep)}</div></details>` : '';
  const gate = advancedGateOpen && !advancedUnlocked ? `<form class="advanced-gate" data-advanced-form><label for="advanced-code-input">Geheimcode für den Advanced-Modus</label><div class="advanced-gate-row"><input id="advanced-code-input" type="password" autocomplete="off" aria-describedby="advanced-code-help" required><button class="secondary-button" type="submit">Freischalten</button></div><small id="advanced-code-help">Den Code bekommst du von der Workshop-Leitung.</small><p class="form-error" role="status">${esc(gateMessage)}</p></form>` : '';
  const advanced = advancedUnlocked ? advancedPanel() : '';
  return `${currentStep === 0 ? hero() : ''}<div class="content-wrap"><div class="step-heading"><span class="step-kicker">STATION ${String(currentStep + 1).padStart(2, '0')} / ${steps.length}</span></div>${heading}${body}${solution}${gate}${advanced}<div class="button-row">${currentStep ? `<button class="secondary-button" data-step="${currentStep - 1}">← Zurück</button>` : '<span></span>'}<button class="primary-button" data-action="done">${currentStep === steps.length - 1 ? 'Fertig ✓' : 'Weiter →'}</button></div></div>`;
}
const art = {
  board: `<svg viewBox="0 0 160 100" role="img" aria-label="Arduino UNO R4 WiFi"><rect x="19" y="10" width="122" height="80" rx="12" fill="#0786a2" stroke="#173178" stroke-width="4"/><rect x="55" y="27" width="48" height="38" rx="4" fill="#242b42"/><text x="79" y="83" text-anchor="middle" font-size="11" fill="white" font-weight="bold">UNO R4 WiFi</text><path d="M28 26h19m66 0h19M28 73h19m66 0h19" stroke="#ffd928" stroke-width="5"/></svg>`,
  led: `<svg viewBox="0 0 160 100" role="img" aria-label="LED"><path d="M63 64v27m27-27v27" stroke="#777f92" stroke-width="5"/><path d="M55 64V39a22 22 0 0 1 44 0v25z" fill="#ff4055" stroke="#a32649" stroke-width="4"/><path d="M44 30l-9-9m76 9 9-9M76 10V1" stroke="#ffd928" stroke-width="5"/></svg>`,
  resistor: `<svg viewBox="0 0 160 100" role="img" aria-label="Vorwiderstand"><path d="M5 50h42m66 0h42" stroke="#7a8298" stroke-width="4"/><rect x="43" y="35" width="75" height="30" rx="8" fill="#dbbd8d" stroke="#7b6040" stroke-width="3"/><path d="M62 36v28m18-28v28m18-28v28" stroke="#bf4d44" stroke-width="5"/></svg>`,
  wire: `<svg viewBox="0 0 160 100" role="img" aria-label="Steckkabel"><path d="M28 17c0 78 104-8 104 66" fill="none" stroke="#ffd326" stroke-width="8"/><rect x="20" y="9" width="17" height="17" rx="3" fill="#30384e"/><rect x="123" y="74" width="17" height="17" rx="3" fill="#30384e"/></svg>`,
  traffic: `<svg viewBox="0 0 160 100" role="img" aria-label="Ampelmodul"><rect x="58" y="5" width="45" height="89" rx="12" fill="#25293b"/><circle cx="80" cy="27" r="12" fill="#ff4055"/><circle cx="80" cy="50" r="12" fill="#ffd62c"/><circle cx="80" cy="73" r="12" fill="#21c987"/></svg>`
};
function start() {
  return `<div class="mission-strip"><span>💡 AN</span><b>→</b><span>💡 BLINKT</span><b>→</b><span>💡💡 WECHSEL</span><b>→</b><span>🚦 AMPEL</span></div><div class="start-note">Dein Fortschritt wird auf diesem Gerät gespeichert.</div><div class="share-card"><img src="assets/workshop-qr.svg" alt="QR-Code zur Workshop-Seite"><div><strong>Seite teilen</strong><p>Mit dem Handy scannen:</p><a href="${publicUrl}" target="_blank" rel="noopener">${publicUrl.replace('https://', '')}</a></div></div>`;
}
function materials() {
  return `<div class="material-grid">${[['Arduino UNO R4 WiFi', art.board], ['LEDs', art.led], ['Vorwiderstände', art.resistor], ['Steckkabel', art.wire], ['Ampelmodul', art.traffic]].map(([title, image]) => `<article class="material-tile"><div>${image}</div><b>${title}</b></article>`).join('')}</div><div class="tiny-banner">Vor dem Umstecken: USB abziehen.</div>`;
}
function ide() {
  return `<div class="visual-steps"><div class="ide-launch"><img class="ide-icon" src="assets/arduino-ide-icon.png" alt="Arduino IDE Logo"><div><i>1</i><b>Arduino IDE öffnen</b></div></div><div><i>2</i><b>UNO R4 WiFi wählen</b></div><div><i>3</i><b>USB-Port wählen</b></div></div>${alertBox('Port fehlt?', 'USB kurz abziehen und wieder einstecken. Wenn der Port fehlt, frage die Workshop-Leitung.')}`;
}
function wiring(image, title, caption) {
  return `<div class="wiring-card"><div class="wiring-head"><span>STECKPLAN</span><b>${title}</b></div><img class="wiring-svg" src="${image}" alt="${esc(title)}: ${esc(caption)}"><p>${caption}</p></div>`;
}
function codePanel(id, starter) {
  const primaryKey = prefix + 'draft-arduino-' + id;
  const legacyKey = prefix + 'draft-' + id;
  const savedValue = read(primaryKey, read(legacyKey, starter));
  const oldAmpelStarter = `const int rledPin = 9;  // Rot\nconst int yledPin = 8;  // Gelb\nconst int gledPin = 7;  // Grün\n\nvoid setup() {\n  pinMode(rledPin, OUTPUT);\n  pinMode(yledPin, OUTPUT);\n  pinMode(gledPin, OUTPUT);\n}\n\nvoid loop() {\n  // Schreibe hier den Ampelablauf\n}`;
  const oldResearchStarter = `const int rot = 9;\nconst int gelb = 8;\nconst int gruen = 7;\n\nvoid setup() {\n  // Pins als Ausgänge einstellen\n}\n\nvoid loop() {\n  // Recherchierte Ampelphasen programmieren\n}`;
  const isOldTrafficTemplate = id === 'code-traffic' && savedValue === trafficSample;
  const isOldStarter = (id === 'code-traffic' && savedValue === oldAmpelStarter) || (id === 'own-traffic-code' && savedValue === oldResearchStarter) || savedValue === codeSolutions[id];
  const value = isOldTrafficTemplate || isOldStarter ? starter : savedValue;
  return `<div class="code-panel"><div class="code-top"><span>DEIN CODE · ARDUINO IDE</span><button type="button" data-action="copy" data-code="${id}">Code kopieren</button></div><textarea id="${id}" class="own-code" data-code-draft="${id}" aria-label="Code für ${esc(id)}" placeholder="Schreibe deinen Ampel-Code hier selbst …" spellcheck="false">${esc(value)}</textarea></div>`;
}
function codeDictionary(id) {
  const items = id === 'code-traffic' ? [
    ['const int rledPin = 9;', 'Speichert D9 als Pin für Rot.'],
    ['const int yledPin = 8;', 'Speichert D8 als Pin für Gelb.'],
    ['const int gledPin = 7;', 'Speichert D7 als Pin für Grün.'],
    ['pinMode(..., OUTPUT);', 'Richtet die drei Pins in setup() als Ausgänge ein.'],
    ['digitalWrite(pin, HIGH);', 'Schaltet die genannte Lampe ein.'],
    ['digitalWrite(pin, LOW);', 'Schaltet die genannte Lampe aus.'],
    ['delay(3000 / 5000 / 2000);', 'Wartet 3, 5 oder 2 Sekunden. delay() zählt Millisekunden.'],
    ['setup() / loop()', 'setup() läuft einmal; loop() wiederholt den Ablauf immer wieder.']
  ] : [
    ['pinMode(pin, OUTPUT);', 'Richtet einen Pin als Ausgang ein.'],
    ['digitalWrite(pin, HIGH / LOW);', 'Schaltet eine LED an oder aus.'],
    ['delay(zeit);', 'Wartet die angegebene Zeit in Millisekunden.'],
    ['setup() / loop()', 'setup() läuft einmal; loop() wiederholt den Ablauf.']
  ];
  return `<h2 class="section-title">Code-Wörterbuch</h2><div class="explain-grid">${items.map(([code, meaning]) => `<div class="explain-item"><code>${esc(code)}</code><span>${meaning}</span></div>`).join('')}</div>`;
}
function project(title, image, caption, id, starter, rows) {
  return `<div class="challenge-banner"><strong>${title}</strong><span>STECKEN · CODE · TESTEN</span></div>${wiring(image, title, caption)}<h2 class="section-title">Dein Code</h2>${codeDictionary(id)}${codePanel(id, starter)}${rows?.length ? `<div class="explain-grid">${rows.map(([term, explanation]) => `<div class="explain-item"><code>${esc(term)}</code><span>${explanation}</span></div>`).join('')}</div>` : ''}<div class="tiny-banner">Erst USB abziehen, dann umstecken.</div>`;
}
function ledOn() {
  return project('Eine LED leuchtet dauerhaft', 'assets/led-einzel-uno.png', 'D8 → Vorwiderstand → langes LED-Bein (+). Kurzes Bein (−) → GND.', 'code-on', codeStarters['code-on'], [['D8', 'Steuert die LED.'], ['HIGH', 'Schaltet die LED ein.']]);
}
function ledBlink() {
  return project('Eine LED blinkt', 'assets/led-einzel-uno.png', 'Der Steckplan bleibt gleich: D8 → Vorwiderstand → LED → GND.', 'code-blink', codeStarters['code-blink'], [['delay(1000)', 'Wartet eine Sekunde.'], ['loop()', 'Wiederholt an, warten, aus, warten.']]);
}
function twoLeds() {
  return project('Zwei LEDs blinken abwechselnd', 'assets/led-zwei-uno.png', 'D8 → eigener Vorwiderstand → rote LED. D9 → eigener Vorwiderstand → blaue LED. Beide kurzen Beine → GND.', 'code-two', codeStarters['code-two'], [['D8 und D9', 'Jede LED hat einen eigenen Pin und Vorwiderstand.'], ['HIGH / LOW', 'Eine LED leuchtet, während die andere aus ist.']]);
}
function trafficWiring() {
  return `${alertBox('Vier Kabel', 'Lies die Aufdrucke am Modul: R → D9 · Y → D8 · G → D7 · GND → GND.')}${wiring('assets/traffic-uno.webp', 'Ampelmodul anschließen', 'Rot an D9, Gelb an D8, Grün an D7 und GND an GND.')}`;
}
function trafficCode() {
  return project('Ampelablauf programmieren', 'assets/traffic-uno.webp', 'Schreibe den Ablauf selbst: erst Gelb, dann Rot, danach Rot und Gelb gemeinsam und zuletzt Grün. Wähle passende Wartezeiten.', 'code-traffic', trafficStarter, []);
}
function observeTraffic() {
  const makeField = (key, placeholder) => `<input class="research-input" type="text" data-research-field="${key}" aria-label="${placeholder}" placeholder="${placeholder}" value="${esc(read(prefix + 'research-arduino-' + key, ''))}">`;
  const phases = Array.from({ length: 8 }, (_, index) => `<tr><th>${index + 1}</th><td>${makeField(index + '-lights', 'z. B. Rot oder Rot + Gelb')}</td><td>${makeField(index + '-duration', 'z. B. 3 oder nicht angegeben')}</td></tr>`).join('');
  const code = codePanel('own-traffic-code', trafficStarter);
  return `${alertBox('Recherche-Auftrag', 'Vergleicht die Ampelphasen aus eurer Recherche. Die Zeiten unterscheiden sich je nach Ort und Ampel.')}<div class="video-card"><div><strong>Video-Tipp: Ampel im YouTube-Short</strong><p>Schaut euch dieses Ampel-Beispiel als Einstieg für eure Recherche an.</p><a href="https://youtube.com/shorts/CgTcDEUpuRM?si=Q0thh3OkOW0jFhOi" target="_blank" rel="noopener noreferrer">Video auf YouTube ansehen ↗</a></div></div><div class="challenge-banner"><strong>Dein Auftrag: Ampel-Recherche</strong><span>RECHERCHIEREN · NOTIEREN · PROGRAMMIEREN</span></div><h2 class="section-title">1. Ampelphasen eintragen</h2><p>Welche Lampen leuchten? Notiert die Dauer, falls sie im Video oder in eurer Recherche genannt wird.</p><div class="observation-table-wrap"><table class="observation-table"><thead><tr><th>Phase</th><th>Welche Lampe(n)?</th><th>Dauer in Sekunden</th></tr></thead><tbody>${phases}</tbody></table></div><div class="tiny-banner">Es gibt verschiedene Ampelabläufe. Programmiere die Phasen, die du recherchiert hast.</div><h2 class="section-title">2. Selbst programmieren</h2><p>Nutzt die gleiche Code-Vorlage wie bei der Ampel-Aufgabe: Rot an D9, Gelb an D8 und Grün an D7. Schreibt euren Ablauf selbst.</p>${code}${alertBox('Sicherheit', 'Das Ampelmodul, seine Versorgung und die Signalbelegung müssen vor dem Anschließen mit der Workshop-Leitung geprüft werden.')}`;
}
function finish() {
  return `<div class="final-art"><img src="assets/cartoon-makerspace.png" alt="Cartoon mit leuchtenden LEDs und Ampel"></div><p>Zeig deinen Wechselblinker und erkläre eine Phase deiner Ampel. Kannst du sagen, was in setup() und loop() passiert?</p>${alertBox('Gut gemacht!', 'Du hast Ausgänge vorbereitet, LEDs geschaltet und einen Ablauf programmiert.')}`;
}
function solutionForStep(index) {
  const solutions = {
    3: ['Schaltung: D8 → Vorwiderstand → langes LED-Bein; kurzes Bein → GND.', codeSolutions['code-on']],
    4: ['Schaltung wie zuvor an D8.', codeSolutions['code-blink']],
    5: ['Rote LED an D8, blaue LED an D9; jede mit eigenem Vorwiderstand, beide kurzen Beine an GND.', codeSolutions['code-two']],
    7: ['Beispiellösung: Gelb 3 s → Rot 5 s → Rot + Gelb 2 s → Grün 5 s. Der Sketch wiederholt die Reihenfolge in loop().', codeSolutions['code-traffic']],
    8: ['Beispiel für eine vollständige Ampel-Lösung. Passe Reihenfolge und Zeiten an das an, was du recherchiert hast.', codeSolutions['code-traffic']]
  };
  const [explanation, code] = solutions[index];
  return `<p>${esc(explanation)}</p><pre class="solution-code"><code>${esc(code)}</code></pre>`;
}
function advancedPanel() {
  const celebration = advancedCelebration ? `<div class="unlock-celebration" role="status"><span class="mini-signal" aria-hidden="true"><i></i><i></i><i></i></span><strong>LICHTER-LOS!</strong><span>Kreuzungs-Challenge freigeschaltet</span></div>` : '';
  return `<section class="advanced-mode">${celebration}<div class="advanced-heading"><span>EXTRA FREIGESCHALTET</span><h2>Advanced-Aufgabe · Die Kreuzung</h2></div><article><h3>Mission: Zwei Ampeln, eine Kreuzung</h3><p>Hol dir eine zweite Ampel von der Workshop-Leitung und programmiere beide Ampeln so, dass sie eine echte Kreuzung sicher regeln.</p></article><article><h3>Plane die Phasen</h3><p>Lege zuerst fest, welche Straße Nord–Süd und welche Ost–West ist. Entwickle dann eine sichere Reihenfolge: Nord–Süd grün bei Ost–West rot; Nord–Süd gelb bei Ost–West rot; kurze Rotphase für beide; danach Ost–West grün bei Nord–Süd rot; Ost–West gelb bei Nord–Süd rot; wieder kurze Rotphase für beide.</p><p><strong>Sicherheitsregel:</strong> Beide Richtungen dürfen niemals gleichzeitig grün sein. Prüfe jede Phase mit der Workshop-Leitung.</p></article><article><h3>Schreibe und teste deinen Sketch</h3><p>Nutze die Pinbelegung und Anschlussanleitung der Workshop-Leitung für die zweite Ampel. Erfinde keine Anschlüsse: Kläre sie vor dem Verbinden. Ziehe vor jedem Umstecken das USB-Kabel ab. Ergänze die Befehle im Sketch, teste Schritt für Schritt und passe die Zeiten an.</p></article></section>`;
}
init();
