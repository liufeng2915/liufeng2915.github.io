// Research overview: play clips only while they are on screen, with a
// play/pause button. Nothing starts by itself when reduced motion is set.
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.research-overview video').forEach(function (video) {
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
