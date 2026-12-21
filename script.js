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
  phase.textContent = v == 0 ? 'Ständerwerk steht' : v == 1 ? 'Fertige Wand' : 'Vom Ständerwerk bis zur fertigen Wand';
}
bau.addEventListener('input', zeigen);
schmal.addEventListener('change', zeigen);
zeigen();

/* Formular: öffnet eine fertige E-Mail */
const formular = document.getElementById('formular');
const fehler = document.getElementById('fehler');
formular.addEventListener('submit', e => {
  e.preventDefault();
  const falsch = [...formular.elements].find(f => f.willValidate && (!f.checkValidity() || (f.required && !f.value.trim())));
  fehler.hidden = !falsch;
  if (falsch) {
    fehler.textContent = falsch.name === 'email' ? 'Bitte geben Sie eine gültige E-Mail-Adresse ein.'
      : falsch.name === 'name' ? 'Bitte geben Sie Ihren Namen ein.' : 'Bitte beschreiben Sie kurz Ihr Projekt.';
    falsch.focus();
    return;
  }
  const d = Object.fromEntries(new FormData(formular));
  const text = `Name: ${d.name}\nE-Mail: ${d.email}\nTelefon: ${d.telefon || '-'}\nLeistung: ${d.leistung}\n\n${d.nachricht}`;
  location.href = 'mailto:maftrockenbau.info@gmail.com?subject=' + encodeURIComponent(`Anfrage ${d.leistung}, ${d.name}`) + '&body=' + encodeURIComponent(text);
});

document.getElementById('jahr').textContent = new Date().getFullYear();
