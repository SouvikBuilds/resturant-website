window.onload = function () {
    const hamburger = document.querySelector(".hamburger img");
    const menuList = document.querySelector(".mobileLayout .list");

    let menuVisible = false;

    if (hamburger && menuList) {
        menuList.style.display = "none";

        hamburger.addEventListener("click", function () {
            menuVisible = !menuVisible;

            if (menuVisible) {
                menuList.style.display = "flex";
                menuList.style.flexDirection = "column";
                menuList.style.gap = "20px";
                menuList.style.background = "#dfdede";
                menuList.style.padding = "20px";
                menuList.style.position = "absolute";
                menuList.style.top = "100%";
                menuList.style.left = "0";
                menuList.style.width = "100%";
                menuList.style.zIndex = "40";
            } else {
                menuList.style.display = "none";
            }
        });
    }

    const images = document.querySelector('.carousel-images');
    const totalSlides = images.children.length;
    let index = 0;

    function updateCarousel() {
        images.style.transform = `translateX(-${index * 100}%)`;
    }

    document.getElementById('next').addEventListener('click', () => {
        index = (index + 1) % totalSlides;
        updateCarousel();
    });

    document.getElementById('prev').addEventListener('click', () => {
        index = (index - 1 + totalSlides) % totalSlides;
        updateCarousel();
    });

    updateCarousel(); // Make sure it's called after images are ready
};
