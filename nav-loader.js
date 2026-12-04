fetch('/nav.html')
  .then(r => r.text())
  .then(html => {
    var slot = document.getElementById('nav-slot');
    if (slot) slot.innerHTML = html;
  });
