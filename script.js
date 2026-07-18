document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var mobileMenu = document.querySelector('.mobile-menu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
    });
  }

  var counters = document.querySelectorAll('.stat-num');
  if (counters.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var el = entry.target;
        var target = parseInt(el.dataset.count, 10) || 0;
        var suffix = el.dataset.suffix || '';
        var duration = 1200;
        var start = performance.now();

        function tick(now) {
          var progress = Math.min((now - start) / duration, 1);
          var value = Math.floor(progress * target);
          el.textContent = value + suffix;
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target + suffix;
          }
        }

        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });

    counters.forEach(function (c) {
      io.observe(c);
    });
  }

  var lightbox = document.querySelector('.lightbox-overlay');
  var lightboxContent = document.querySelector('.lightbox-content');

  if (lightbox && lightboxContent) {
    document.querySelectorAll('.gallery-item[data-full]').forEach(function (item) {
      item.addEventListener('click', function () {
        var type = item.dataset.type || 'photo';
        var src = item.dataset.full;
        var caption = item.querySelector('.gcaption') ? item.querySelector('.gcaption').textContent : '';

        lightboxContent.innerHTML = `
          <button class="lightbox-close" aria-label="Fermer">✕</button>
          ${type === 'video'
            ? `<video src="${src}" controls autoplay playsinline></video>`
            : `<img src="${src}" alt="${caption}">`}
        `;

        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';

        var closeBtn = lightboxContent.querySelector('.lightbox-close');
        if (closeBtn) {
          closeBtn.addEventListener('click', closeLightbox);
        }
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightboxContent.innerHTML = '';
      document.body.style.overflow = '';
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });
  }
});