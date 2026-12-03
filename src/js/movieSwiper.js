import Swiper from "swiper/bundle";
import "swiper/css/bundle";


export function initMovieSwiper() {
    return new Swiper(".mySwiper", {
        slidesPerView: 4,
        grid: {
            rows: 2,
        },
        spaceBetween: 20,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },


        breakpoints: {
            320: {
                slidesPerView: 1,
            },
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 4,
            },
        },
    });
}

