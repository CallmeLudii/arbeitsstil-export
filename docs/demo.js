(() => {
  'use strict';
  const { example, prepare, packageFiles, zip } = window.Arbeitsstil;
  const form = document.querySelector('#interview');
  const fields = [...form.querySelectorAll('textarea')];
  const review = document.querySelector('#pruefen');
  const confirm = document.querySelector('#bestatigen');
  const exportButton = document.querySelector('#export');
  const output = document.querySelector('#vorschau');
  const rulesList = document.querySelector('#regelliste');
  const status = document.querySelector('#status');
  const select = document.querySelector('#datei');
  const preview = document.querySelector('#dateivorschau');
  let rules = [];
  let files = null;
  const message = (value) => { status.textContent = value; };

  function reset() {
    rules = [];
    files = null;
    review.hidden = true;
    output.hidden = true;
    exportButton.disabled = true;
    message('');
  }
  form.addEventListener('input', reset);
  document.querySelector('#beispiel').addEventListener('click', () => {
    reset();
    fields.forEach((field, i) => { field.value = example[i]; });
    message('Drei Beispielregeln geladen.');
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    reset();
    try { rules = prepare(fields.map(field => field.value)); }
    catch (error) { message(error.message); return; }
    if (!rules.length) {
      message('Trage mindestens eine Arbeitsregel ein oder lade das Beispiel.');
      return;
    }
    rulesList.replaceChildren(...rules.map(rule => {
      const li = document.createElement('li');
      li.textContent = rule.id + ' · ' + rule.topic + ' — ' + rule.rule;
      return li;
    }));
    review.hidden = false;
    message('Prüfe die Liste und bestätige die Arbeitsregeln.');
    confirm.focus();
  });
  confirm.addEventListener('click', () => {
    files = packageFiles(rules);
    select.replaceChildren(...Object.keys(files).map(name => new Option(name, name)));
    preview.textContent = files[select.value];
    output.hidden = false;
    exportButton.disabled = false;
    message('Fünf Dateien aus den bestätigten Regeln erstellt.');
    select.focus();
  });
  select.addEventListener('change', () => { preview.textContent = files[select.value]; });
  exportButton.addEventListener('click', () => {
    if (!files) return;
    const data = new Blob(zip(files), { type: 'application/zip' });
    const url = URL.createObjectURL(data);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Arbeitsstil-Paket.zip';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
