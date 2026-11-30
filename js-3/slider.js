
document.addEventListener("DOMContentLoaded", () => {
    const sliderEl = document.querySelector(".second-swiper");
    if (!sliderEl) return;

    new Swiper(sliderEl, {
        loop: false,
        spaceBetween: 14,
        slidesPerView: 'auto',

        pagination: {
            el: ".second-slider-pagination",
            clickable: true,
            bulletClass: 'swiper-pagination-bullet',
            bulletActiveClass: 'swiper-pagination-bullet-active',
        },

        navigation: {
            nextEl: ".s7__arrow-next",
            prevEl: ".s7__arrow-prev"
        }
    });
});
