// Quiz
function checkQuiz() {
  var answers = { q1: 'b', q2: 'a', q3: 'c', q4: 'b', q5: 'a' };
  var score = 0;
  var total = 5;
  
  for (var q in answers) {
    var selected = document.querySelector('input[name="' + q + '"]:checked');//cherche le bouton radio coché
    if (selected && selected.value === answers[q]) {
      score++;
    }
  }
  
  var result = document.getElementById('result');
  result.style.display = 'block';
  
  var msg = '';
  if (score === 5) msg = 'Parfait ! Tu me connais tres bien !';
  else if (score >= 3) msg = 'Pas mal du tout !';
  else msg = 'Relis mon site pour mieux me connaitre !';
  
  result.innerHTML = '<h3>Score : ' + score + '/' + total + '</h3><p>' + msg + '</p>';
}

// Contact form
function sendMessage(e) {
  e.preventDefault();//Empêcher le rechargement de la page
  
  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var msg = document.getElementById('msg').value;
  var messageBox = document.getElementById('formMessage');
  
  if (name && email && msg) {
    messageBox.className = 'message success';
    messageBox.innerHTML = 'Merci ' + name + ' ! Message envoye.';//Applique une classe CSS de succès
    messageBox.style.display = 'block';//Rend le message visible.
    document.getElementById('contactForm').reset();//Vide tous les champs du formulaire.
  } else {
    messageBox.className = 'message error';
    messageBox.innerHTML = 'Remplis tous les champs stp.';
    messageBox.style.display = 'block';
  }
}
