// travil-agency
var swiper = new Swiper("#travil-agency .mySwiper", {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  speed: 900,
  breakpoints: {
    200: {
      slidesPerView: 2,
    },
    640: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 4,
    },
    1024: {
      slidesPerView: 5,
    },
  },
});

// slider
var swiper = new Swiper("#weekly-travelling .placeSlider", {

  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  speed: 900,
  breakpoints: {
    200: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    640: {
      slidesPerView: 1,
      spaceBetween: 25,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 25,
    },
    1024: {
      slidesPerView: 2,
      spaceBetween: 25,
    },
  },

});
// slider bar
var swiper = new Swiper("#marquee-slider .Slider-toLeft", {

  loop: true,
  speed: 10000,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
  },
  breakpoints: {
    300: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },
});

var swiper = new Swiper("#marquee-slider .Slider-toRight", {

  loop: true,
  speed: 10000,
  autoplay: {
    delay: 0,
    reverseDirection: true,
    disableOnInteraction: false,
  },
  breakpoints: {
    200: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },

});

//testimonial-slider
var swiper = new Swiper("#testimonial .testimonial-slider", {

  loop: true,
  speed: 900,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    200: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 1,
    },
    1024: {
      slidesPerView: 2,
      spaceBetween: 15,
    },
  },

});

// img slider 
var swiper = new Swiper("#img-collection .slider-img-collection", {

  loop: true,
  speed: 900,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    200: {
      slidesPerView: 2,
      spaceBetween: 0,
    },
    640: {
      slidesPerView: 3,
      spaceBetween: 0,
    },
    768: {
      slidesPerView: 4,
      spaceBetween: 0,
    },
    1024: {
      slidesPerView: 6,
      spaceBetween: 0,
    },
  },

});

// search box for nav
const search = document.querySelector(".search-box");
console.log(search)
const s_button = document.querySelector("#nav-search");
console.log(s_button)
const s_cancle = document.querySelector(".cancle");

s_button.addEventListener("click", () => {

  if(!s_button.classList.contains("searchbox-active")){

    search.classList.remove("searchbox-deactive")
    search.classList.add("searchbox-active")
  }
})
s_cancle.addEventListener("click", () => {

  if(!s_cancle.classList.contains("searchbox-deactive")){

    search.classList.remove("searchbox-active")
    search.classList.add("searchbox-deactive")
  }

  // search.classList.remove("searchbox-active")
  // search.classList.add("searchbox-deactive")
})

// header box shadow
const header = document.querySelector("#head")
document.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.style.boxShadow = "5px 5px 10px rgba(0, 0, 0, 0.1)";
  }
  else {
    header.style.boxShadow = "none";

  }
})


// aos animation
AOS.init({
  duration: 900, // values from 0 to 3000, with step 50ms
  once: true,    // whether animation should happen only once - while scrolling down
});

