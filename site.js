document.querySelectorAll('form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var regles = {
      nom: function (v) { return v.trim() ? '' : 'Indique ton prénom.'; },
      email: function (v) { return /^[^@ ]+@[^@ ]+[.][^@ ]+$/.test(v.trim()) ? '' : 'Vérifie ton adresse, par exemple prenom@mail.com.'; },
      message: function (v) { return v.trim() ? '' : 'Écris ta question.'; }
    };
    var premier = null;
    form.querySelectorAll('input, textarea').forEach(function (champ) {
      var erreur = regles[champ.name](champ.value);
      var p = document.getElementById('err-' + champ.name);
      p.textContent = erreur;
      p.hidden = !erreur;
      champ.setAttribute('aria-invalid', erreur ? 'true' : 'false');
      if (erreur && !premier) premier = champ;
    });
    var info = form.parentNode.querySelector('.form-info');
    info.hidden = !!premier;
    // TODO : brancher ici le service d'envoi (e-mail ou formulaire) avant la mise en ligne.
    if (premier) premier.focus(); else info.focus();
  });
});
