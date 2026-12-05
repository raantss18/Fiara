// Owner sheet form: nothing is stored or sent by this page. It only writes
// a WhatsApp message that the owner sends themself, with their photos.
(function () {
  var form = document.getElementById('fiche');
  if (!form) return;
  var lieu = new URLSearchParams(location.search).get('lieu') || '';
  // An OpenStreetMap reference of the app (n123, w456), nothing else.
  if (/^[nw][0-9]{1,15}$/.test(lieu)) document.getElementById('lieu').value = lieu;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = function (id) { return document.getElementById(id).value.trim(); };
    var error = document.getElementById('erreur');
    if (!value('nom') || !document.getElementById('accord').checked) {
      error.hidden = false;
      return;
    }
    error.hidden = true;
    var lines = [
      'Fiche F-iara' + (value('lieu') ? ' (' + value('lieu') + ')' : ''),
      'Nom : ' + value('nom'),
      'Type : ' + value('genre'),
    ];
    [['adresse', 'Adresse'], ['horaires', 'Horaires'], ['tel', 'Téléphone'],
      ['specialites', 'Spécialités'], ['description', 'Description'],
      ['prix', 'Prix'], ['page', 'Page']].forEach(function (field) {
      if (value(field[0])) lines.push(field[1] + ' : ' + value(field[0]));
    });
    lines.push("Je suis le propriétaire ou son représentant et j'autorise l'affichage dans F-iara.");
    location.href = 'https://wa.me/261334383882?text=' + encodeURIComponent(lines.join('\n'));
  });
})();
