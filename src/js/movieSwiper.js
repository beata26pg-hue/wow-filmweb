import Swiper from "swiper/bundle";
import "swiper/css/bundle";


export function initMovieSwiper() {
    return new Swiper(".mySwiper", {
        slidesPerView: 2,
        loop: true,
        pagination: true,
        slidesPerView: 2,
        slidesPerGroup: 2,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        grid: {
            rows: 1,
        },
        spaceBetween: 20,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: {
                slidesPerView: 4,
                slidesPerView: 4,
                slidesPerGroup: 4,
            },
            1024: {
                slidesPerView: 5,
                slidesPerView: 5,
                slidesPerGroup: 2,
                grid: {
                    rows: 2,
                },
            },
        },
    });
}

