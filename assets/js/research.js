// Research pages: play clips only while they are on screen, with a
// play/pause button. Nothing starts by itself when reduced motion is set.
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.visual video').forEach(function (video) {
    var button = video.parentNode.querySelector('.visual-toggle');
    var wanted = !still;
    var visible = false;
    function update() {
      if (wanted && visible) {
        var p = video.play();
        if (p) p.catch(function () { wanted = false; label(); });
      } else {
        video.pause();
      }
      label();
    }
    function label() { button.textContent = wanted ? 'Pause' : 'Play'; }
    button.hidden = false;
    button.addEventListener('click', function () { wanted = !wanted; update(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[entries.length - 1].isIntersecting;
        update();
      }, { threshold: 0.35 }).observe(video);
    } else {
      wanted = false;
      visible = true;
      label();
    }
  });
})();

// Direction pages: contents list and the folded list of papers.
(function () {
  var contents = document.querySelector('.sub-contents');
  if (!contents) return;
  var phone = window.matchMedia('(max-width: 859px)');
  function fold() { contents.open = !phone.matches; }
  if (phone.addEventListener) phone.addEventListener('change', fold);

  var links = [].slice.call(contents.querySelectorAll('a'));
  links.forEach(function (a) {
    a.addEventListener('click', function () { if (phone.matches) contents.open = false; });
  });

  // Mark the section being read
  var heads = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
  function mark() {
    var now = -1;
    heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < 140) now = i; });
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) now = links.length - 1;
    links.forEach(function (a, i) {
      if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  var queued = false;
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; mark(); });
  }, { passive: true });
  mark();

  // A link to one paper opens the list first
  function reveal() {
    var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    var list = target && target.closest('details.papers');
    if (list) { list.classList.add('at-once'); list.open = true; target.scrollIntoView(); }
  }
  window.addEventListener('hashchange', reveal);
  reveal();
})();

// Full-size view of a figure. Without script, or with a modifier key, the
// link opens the image file itself.
(function () {
  if (!window.HTMLDialogElement) return;
  var view, opener;
  function build() {
    view = document.createElement('dialog');
    view.className = 'figure-view';
    view.innerHTML = '<div class="bar"><p id="figure-view-title"></p><button type="button" class="size" aria-pressed="false">Actual size</button>' +
      '<a target="_blank" rel="noopener">Open image file</a><button type="button" class="close-view">Close</button></div>' +
      '<div class="scroll" tabindex="0"><img alt=""></div>';
    view.setAttribute('aria-labelledby', 'figure-view-title');
    document.body.appendChild(view);
    view.querySelector('.close-view').addEventListener('click', function () { view.close(); });
    view.querySelector('.size').addEventListener('click', function () {
      this.setAttribute('aria-pressed', String(view.classList.toggle('actual')));
    });
    view.addEventListener('click', function (e) { if (e.target === view) view.close(); });
    view.addEventListener('close', function () { if (opener) opener.focus(); });
  }
  document.querySelectorAll('.v2 a.zoom').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      if (!view) build();
      opener = a;
      view.classList.remove('actual');
      view.querySelector('.size').setAttribute('aria-pressed', 'false');
      var box = a.closest('figure, .model, .theme');
      var head = box && box.querySelector('h3');
      var name = a.dataset.title || (head && head.firstChild.textContent.trim()) || document.querySelector('h1').textContent.trim();
      view.querySelector('p').textContent = name + ': original figure';
      var img = view.querySelector('img');
      img.src = a.href;
      img.alt = name + ', original figure from the paper';
      view.querySelector('.bar a').href = a.href;
      view.showModal();
    });
  });
})();
