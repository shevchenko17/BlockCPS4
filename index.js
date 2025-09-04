document.addEventListener("DOMContentLoaded", function () {
  if(window.innerWidth <= 768){
    const swiper = new Swiper(".swiper", {
      slidesPerView: 1.3,
      spaceBetween: 32,
      slidesOffsetBefore: 16,
      slidesOffsetAfter: 16,
      centeredSlidesBounds: true,
      pagination: {
          el: ".swiper-pagination",
          clickable: true,
      },
  });
  }



const toggleButton = document.getElementById("togglebutton");
const toggleText = toggleButton.querySelector(".main_button-text");
const mainImg = document.querySelector(".main-img");
const gridItems = document.querySelectorAll(".swiper-slide");
let isExpanded = false;
toggleButton.addEventListener("click", () => {
 if (isExpanded) {
   gridItems.forEach((item, index) => {
     if (window.innerWidth >= 1120) {
       if (index >= 8) item.classList.add("hidden");
     } else if (window.innerWidth >= 768) {
       if (index >= 6) item.classList.add("hidden");
     }


   });
   toggleText.textContent = "Показать всё";
   mainImg.classList.remove("rotated");
 } else {
   gridItems.forEach(item => item.classList.remove("hidden"));
   toggleText.textContent = "Скрыть";
   mainImg.classList.add("rotated");
 }
 isExpanded = !isExpanded;
});
});
