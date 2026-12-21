/* Wand: der Regler verschiebt die Grenzen der Bauphasen */
const bau = document.getElementById('bau');
const phase = document.getElementById('phase');
const grenzen = [0.8, 0.6, 0.4, 0.2];
bau.addEventListener('input', () => {
  const s = (bau.value - 50) / 50 * 0.8;
  grenzen.forEach((g, i) => {
    document.getElementById('r' + i).setAttribute('width', 1600 * Math.min(1, Math.max(0, g + s)));
  });
  phase.textContent = bau.value == 0 ? 'Ständerwerk steht'
    : bau.value == 100 ? 'Fertig für den Maler'
    : 'Vom Ständerwerk bis zur fertigen Wand';
});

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
