/* Wand: der Regler verschiebt die Grenzen der Bauphasen.
   Links bleibt die Wand fertig, dort steht auf großen Bildschirmen der Text. */
const bau = document.getElementById('bau');
const phase = document.getElementById('phase');
const bilder = [...document.querySelectorAll('#wand img')].slice(1);
const schmal = matchMedia('(max-width:820px)');
function zeigen() {
  const start = schmal.matches ? 0 : 46;
  const v = bau.value / 100;
  bilder.forEach((b, i) => {
    const anteil = Math.min(1, Math.max(0, v * 1.75 - i * 0.25));
    b.style.setProperty('--bis', start + (100 - start) * anteil + '%');
  });
  const stand = v == 0 ? 'Ständerwerk steht' : v == 1 ? 'Fertige Wand' : 'Vom Ständerwerk bis zur fertigen Wand';
  phase.textContent = stand;
  bau.setAttribute('aria-valuetext', `${bau.value} Prozent, ${stand}`);
}
bau.addEventListener('input', zeigen);
schmal.addEventListener('change', zeigen);
zeigen();

/* Formular: öffnet eine fertige E-Mail */
const formular = document.getElementById('formular');
const fehler = document.getElementById('fehler');
const meldungen = {
  name: 'Bitte geben Sie Ihren Namen ein.',
  nachricht: 'Bitte beschreiben Sie kurz Ihr Projekt.',
  datenschutz: 'Bitte bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben.'
};
const pflicht = [...formular.elements].filter(f => f.required);
const leer = f => f.type === 'checkbox' ? !f.checked : !f.value.trim();
const beschreiben = (f, falsch) => {
  const ids = (f.getAttribute('aria-describedby') || '').split(' ').filter(id => id && id !== 'fehler');
  if (falsch) ids.push('fehler');
  falsch ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid');
  ids.length ? f.setAttribute('aria-describedby', ids.join(' ')) : f.removeAttribute('aria-describedby');
};
formular.addEventListener('submit', e => {
  e.preventDefault();
  const falsch = pflicht.filter(leer);
  pflicht.forEach(f => beschreiben(f, falsch.includes(f)));
  fehler.textContent = falsch.map(f => meldungen[f.name]).join(' ');
  fehler.hidden = !falsch.length;
  if (falsch.length) { falsch[0].focus(); return; }
  const d = Object.fromEntries(new FormData(formular));
  const text = `Name: ${d.name}\nTelefon: ${d.telefon || '-'}\nLeistung: ${d.leistung}\n\n${d.nachricht}`;
  location.href = 'mailto:maftrockenbau.info@gmail.com?subject=' + encodeURIComponent(`Anfrage ${d.leistung}, ${d.name}`) + '&body=' + encodeURIComponent(text.replace(/\r?\n/g, '\r\n'));
});
