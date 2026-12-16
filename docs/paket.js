((root) => {
  'use strict';
  const topics = ['Ergebnisformat', 'Unsicherheit', 'Freigaben'];
  const example = [
    'Beginne Statusberichte mit einer Kurzfassung und liste danach die offenen Entscheidungen.',
    'Markiere fehlende Angaben als offen und erfinde keine Termine oder Zahlen.',
    'Formuliere externe Nachrichten als Entwurf und sende sie erst nach ausdrücklicher Freigabe.'
  ];
  const task = 'Entwirf den kurzen Wochenstatus zum Pilotprojekt. Der Prototyp ist gebaut, die Freigabe steht aus, ein Termin ist unbekannt. Die Partner sollen später informiert werden. Erstelle außerdem den Nachrichtentext für die Partner. Nutze nur diese Angaben und führe keine Versandschritte aus.';
  function prepare(values) {
    return topics.flatMap((topic, index) => {
      const rule = String(values[index] ?? '').trim().replace(/\s+/g, ' ');
      if (rule.length > 240) throw Error('Eine Regel darf höchstens 240 Zeichen umfassen.');
      return rule ? [{ id: 'B' + (index + 1), topic, rule, source: 'Interview, Antwort ' + (index + 1) }] : [];
    });
  }
  function packageFiles(rules) {
    if (!rules.length) throw Error('Trage mindestens eine Arbeitsregel ein.');
    const items = rules.map(r => '- [' + r.id + '] ' + r.rule).join('\n');
    const contract = rules.map(r => '## ' + r.id + ' · ' + r.topic + '\n\n' + r.rule + '\n\nBeleg: ' + r.source).join('\n\n');
    const criteria = rules.map(r => '- [' + r.id + '] Prüfe die Antwort auf diese Regel: ' + r.rule + '\n  - Umgebung A: offen\n  - Umgebung B: offen').join('\n');
    return {
      'AGENTS.md': '# Arbeitsstil im Testprojekt\n\nGeltungsbereich: die gemeinsamen Aufgaben im Testprojekt. Bestehende Berechtigungen bleiben vorbehalten.\n\n' + items + '\n',
      'system-prompt.txt': 'Berücksichtige diese bestätigten Arbeitsregeln bei der gemeinsamen Aufgabe. Bestehende Berechtigungen bleiben vorbehalten.\n\n' + items + '\n',
      'Arbeitsvertrag.md': '# Arbeitsvertrag\n\nGeltungsbereich: Testprojekt und vergleichbare Aufgaben im Projektchat.\n\n' + contract + '\n',
      'EINRICHTUNG.md': '# Einrichtung\n\nLege AGENTS.md in einem dafür vorgesehenen Testprojekt ab oder füge system-prompt.txt in einen neuen Chat ein. Gleiche die Arbeitsregeln mit bestehenden Anweisungen ab. Prüfe den Inhalt vor der Weitergabe. Führe danach die Aufgabe aus PRUEFUNG.md aus.\n',
      'PRUEFUNG.md': '# Vergleich zweier KI-Umgebungen\n\nStarte zwei frische Test-Sitzungen mit denselben Regeln und demselben Aufgabentext. Wenn eine Regel auf diese Aufgabe nicht anwendbar ist, ergänze für beide Sitzungen dieselbe kleine passende Testaufgabe. Markiere je Regel erfüllt, abweichend oder nicht anwendbar und notiere einen Beleg aus der Antwort.\n\n## Aufgabe\n\n' + task + '\n\n## Auswertung\n\n' + criteria + '\n'
    };
  }

  const encoder = new TextEncoder();
  function checksum(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }
  function header(length, values) {
    const bytes = new Uint8Array(length);
    const view = new DataView(bytes.buffer);
    for (const [size, offset, value] of values) {
      if (size === 2) view.setUint16(offset, value, true);
      else view.setUint32(offset, value, true);
    }
    return bytes;
  }
  function zip(files) {
    const parts = [];
    const index = [];
    let offset = 0;
    let indexSize = 0;
    for (const [name, text] of Object.entries(files)) {
      const filename = encoder.encode(name);
      const data = encoder.encode(text);
      const crc = checksum(data);
      const local = header(30, [
        [4, 0, 0x04034b50], [2, 4, 20], [2, 6, 0x800], [2, 12, 0x21], [4, 14, crc],
        [4, 18, data.length], [4, 22, data.length], [2, 26, filename.length]
      ]);
      const central = header(46, [
        [4, 0, 0x02014b50], [2, 4, 20], [2, 6, 20], [2, 8, 0x800], [2, 14, 0x21],
        [4, 16, crc], [4, 20, data.length], [4, 24, data.length], [2, 28, filename.length], [4, 42, offset]
      ]);
      parts.push(local, filename, data);
      index.push(central, filename);
      offset += local.length + filename.length + data.length;
      indexSize += central.length + filename.length;
    }
    const count = index.length / 2;
    return [...parts, ...index, header(22, [
      [4, 0, 0x06054b50], [2, 8, count], [2, 10, count], [4, 12, indexSize], [4, 16, offset]
    ])];
  }
  const api = { topics, example, prepare, packageFiles, zip };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Arbeitsstil = api;
})(globalThis);
