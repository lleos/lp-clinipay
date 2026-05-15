 /* ═══════════════════════════════════════════════════
       VIDEO PLAYER — IntersectionObserver autoplay
       Behaviour:
       - Lazy-load: src set only when 200px from viewport
       - Autoplay (muted) when ≥40% visible
       - Pause when scrolled out
       - Click: unmute + show native controls + play
       - Keyboard: Space/Enter = click
       - iOS: playsinline + muted required for autoplay
    ═══════════════════════════════════════════════════ */
function initVideoPlayer() {
  var shell = document.getElementById('vpShell');
  var video = document.getElementById('vpVideo');
  var overlay = document.getElementById('vpOverlay');
  var skeleton = document.getElementById('vpSkeleton');

  if (!shell || !video || !overlay || !skeleton) return;

  var SRC = './assets/videos/DEPOIMENTO-CLINIPAY.mp4';
  var hasInteracted = false;
  var srcLoaded = false;

  /* ── Load video src lazily ── */
  function loadSrc() {
    if (srcLoaded) return;
    srcLoaded = true;
    video.src = SRC;
    video.load();
  }

  /* ── Video ready ── */
  video.addEventListener('canplaythrough', function () {
    video.classList.add('loaded');
    skeleton.classList.add('loaded');
  });

  /* ── Lazy-load observer: trigger src 200px before view ── */
  var lazyObs = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      loadSrc();
      lazyObs.disconnect();
    }
  }, { rootMargin: '200px' });

  lazyObs.observe(shell);

  /* ── Autoplay observer: play/pause on visibility ── */
  var playObs = new IntersectionObserver(function (entries) {
    var entry = entries[0];

    if (entry.isIntersecting) {
      loadSrc();

      if (!hasInteracted) {
        video.muted = true;

        var p = video.play();

        if (p && typeof p.catch === 'function') {
          p.catch(function () {});
        }
      }
    } else {
      if (!hasInteracted) {
        video.pause();
      }
    }
  }, { threshold: 0.4 });

  playObs.observe(shell);

  /* ── Click: unlock audio + show native controls ── */
  function handleActivate() {
    hasInteracted = true;

    // Hide custom overlay
    overlay.classList.add('hidden');

    // Enable sound + controls
    video.muted = false;
    video.controls = true;

    if (video.paused) {
      var p = video.play();

      if (p && typeof p.catch === 'function') {
        p.catch(function () {});
      }
    }
  }

  /* ── Mouse interaction ── */
  shell.addEventListener('click', handleActivate);

  /* ── Keyboard accessibility ── */
  shell.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleActivate();
    }
  });

  /* ── Pause when tab loses focus ── */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      video.pause();
    }
  });
}