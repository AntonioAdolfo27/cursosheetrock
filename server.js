(function () {
  'use strict';
  /* Cambia este número: solo dígitos, con código de país */
  var WHATSAPP = '18498650557';

  document.getElementById('year').textContent = new Date().getFullYear();

  /* Menú móvil */
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function toggle(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  burger.addEventListener('click', function () { toggle(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') toggle(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });

  /* Galería ampliada */
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg');
  document.getElementById('gallery').addEventListener('click', function (e) {
    var img = e.target.closest('button') && e.target.closest('button').querySelector('img');
    if (!img) return;
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt; lb.showModal();
  });
  document.getElementById('lbClose').addEventListener('click', function () { lb.close(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });

  /* Formularios hacia WhatsApp */
  function wire(id, title, fields) {
    var f = document.getElementById(id), msg = f.querySelector('.msg');
    function say(t, ok) { msg.textContent = t; msg.className = 'msg ' + (ok ? 'ok' : 'err'); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.elements.web.value) return; /* trampa para bots */
      var d = {};
      for (var i = 0; i < fields.length; i++) {
        var k = fields[i]; d[k] = (f.elements[k].value || '').trim();
        if (!d[k]) { say('Completa todos los campos para continuar.', false); f.elements[k].focus(); return; }
      }
      if (!/^\S+@\S+\.\S+$/.test(d.email)) { say('Revisa el formato del correo electrónico.', false); f.elements.email.focus(); return; }
      if (d.telefono.replace(/\D/g, '').length < 10) { say('Ingresa un teléfono válido, con al menos 10 dígitos.', false); f.elements.telefono.focus(); return; }
      var lines = [title, ''].concat(fields.map(function (k) { return k.charAt(0).toUpperCase() + k.slice(1) + ': ' + d[k]; }));
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      say('Listo. Se abrió WhatsApp con tu mensaje; envíalo para completar la solicitud.', true);
      f.reset();
    });
  }
  wire('regForm', 'Solicitud de inscripción, Curso de SheetRock', ['nombre', 'apellido', 'email', 'telefono']);
  wire('conForm', 'Mensaje de contacto, Curso de SheetRock', ['nombre', 'email', 'telefono', 'motivo', 'mensaje']);
})();