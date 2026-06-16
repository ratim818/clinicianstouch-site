// Mobile nav toggle
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { obs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form -> compose an email to the team (no backend required).
  // To switch to server-side delivery, set the <form> action to your Formspree
  // endpoint and method="POST", and remove this handler.
  var form = document.getElementById('contact-form');
  if (form && !form.getAttribute('action')) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = val('name'), email = val('email'), org = val('org'),
          interest = val('interest'), message = val('message');
      var subject = 'Website inquiry' + (interest ? ' — ' + interest : '');
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nOrganization: ' + org +
                 '\nArea of interest: ' + interest + '\n\n' + message;
      var note = document.getElementById('form-note');
      if (note) { note.hidden = false; }
      window.location.href = 'mailto:Admin@clinicianstouch.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
