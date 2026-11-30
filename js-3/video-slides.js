(function () {
  console.log('[VideoSlides] Global script loaded');

  // Карта відео за назвами файлів у зображеннях
  var VIDEO_MAP = {
    'hz-2-1.webp': 'https://itden-cdn.b-cdn.net/stiff/hz-2-1.MP4',
    'hz-2-2.webp': 'https://itden-cdn.b-cdn.net/stiff/hz-2-2.MP4',
    'hz-2-3.webp': 'https://itden-cdn.b-cdn.net/stiff/hz-2-3.MP4',
    'hz-2-4.webp': 'https://itden-cdn.b-cdn.net/stiff/hz-2-4.MP4',
    'hz-2-5.webp': 'https://itden-cdn.b-cdn.net/stiff/hz-2-5.MP4',
    'hz-2-10.webp': 'https://itden-cdn.b-cdn.net/3-in-1_new/slider-3/8.MP4',
    'hz-2-11.webp': 'https://itden-cdn.b-cdn.net/3-in-1_new/slider-3/3.MP4',
    'hz-2-16.webp': 'https://itden-cdn.b-cdn.net/3-in-1_new/slider-3/13.MP4',
    'hz-2-18.webp': 'https://itden-cdn.b-cdn.net/3-in-1_new/slider-3/1.MP4',
    'hz-2-20.webp': 'https://itden-cdn.b-cdn.net/3-in-1_new/slider-3/4.MP4'
  };

  function getVideoUrl(slide, img) {
    if (slide) {
      var directUrl = slide.getAttribute('data-video');
      if (directUrl) return directUrl;
    }
    if (!img) return null;
    var src = img.getAttribute('src') || img.getAttribute('data-src') || '';
    var filename = src.split('/').pop().split('?')[0];
    return VIDEO_MAP[filename] || null;
  }

  function killAllVideos() {
    var videos = document.querySelectorAll('.s9__slide video');
    if (videos.length > 0) {
      console.log('[VideoSlides] Killing active videos:', videos.length);
    }
    videos.forEach(function (v) {
      v.pause();
      v.src = '';
      v.load();
      var parentSlide = v.closest('.s9__slide');
      if (parentSlide) {
        var parentImg = parentSlide.querySelector('.s9__img');
        if (parentImg) parentImg.style.cssText = '';
        var playBtn = parentSlide.querySelector('.s5-play-btn');
        if (playBtn) playBtn.style.display = 'block';
      }
      v.remove();
    });
  }

  function openVideo(slide, url) {
    console.log('[VideoSlides] Opening video:', url);
    killAllVideos();

    slide.style.setProperty('position', 'relative', 'important');
    slide.style.setProperty('overflow', 'hidden', 'important');

    var img = slide.querySelector('.s9__img');
    if (img) {
      img.style.cssText = 'visibility: hidden !important; opacity: 0 !important;';
    }

    var playBtn = slide.querySelector('.s5-play-btn');
    if (playBtn) {
      playBtn.style.display = 'none';
    }

    var v = document.createElement('video');
    v.setAttribute('src', url);
    v.setAttribute('controls', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.setAttribute('autoplay', '');
    v.setAttribute('preload', 'auto');
    v.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100% !important;min-height:100%;object-fit:cover;z-index:99;background:#000;display:block;';

    v.addEventListener('ended', function () { 
      console.log('[VideoSlides] Video ended');
      killAllVideos(); 
    });

    slide.appendChild(v);

    var p = v.play();
    if (p && typeof p.then === 'function') {
      p.then(function () {
        console.log('[VideoSlides] Play started successfully');
      }).catch(function (err) {
        console.warn('[VideoSlides] Play blocked, retrying muted...', err);
        v.muted = true;
        v.play().catch(function (e2) { 
          console.error('[VideoSlides] Critical play failure:', e2.message); 
        });
      });
    }
  }

  function initApp() {
    // Ініціалізація Swiper
    var sliderEl = document.querySelector('.second-swiper');
    if (sliderEl) {
      new Swiper(sliderEl, {
        loop: false,
        spaceBetween: 14,
        slidesPerView: 'auto',
        pagination: {
          el: '.second-slider-pagination',
          clickable: true,
          bulletClass: 'swiper-pagination-bullet',
          bulletActiveClass: 'swiper-pagination-bullet-active',
        },
        navigation: {
          nextEl: '.s7__arrow-next',
          prevEl: '.s7__arrow-prev'
        }
      });
    }

    // Слухачі подій для відтворення відео
    document.addEventListener('click', function (e) {
      if (e.target.tagName === 'VIDEO') return;

      var slide = e.target.closest('.s9__slide');
      if (!slide) return;

      var img = slide.querySelector('.s9__img');
      var url = getVideoUrl(slide, img);
      
      if (url) {
        e.preventDefault();
        e.stopPropagation();
        openVideo(slide, url);
      }
    }, true);

    document.addEventListener('touchmove', function (e) {
      if (e.target.tagName === 'VIDEO') return;
      if (e.target.closest('.s9__slide')) {
        killAllVideos();
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();