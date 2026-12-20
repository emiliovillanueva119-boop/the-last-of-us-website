

document.addEventListener("DOMContentLoaded", function() {

    // WELCOME SCREEN

    const enterButton = document.getElementById("enter-button");
    const welcomeScreen = document.getElementById("welcome-screen");

    if (enterButton && welcomeScreen) {
        enterButton.addEventListener("click", function() {
            welcomeScreen.classList.add("hidden");
        });
    }


    // IMAGE LIGHTBOX

    const galleryImages = document.querySelectorAll("#gallery img");

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeLightbox = document.getElementById("close-lightbox");


    // OPEN IMAGE

    galleryImages.forEach(function(image) {

        image.addEventListener("click", function() {

            lightboxImg.src = this.src;
            lightbox.style.display = "flex";

        });

    });


    // CLOSE WITH X

    closeLightbox.addEventListener("click", function() {

        lightbox.style.display = "none";
        lightboxImg.src = "";

    });


    // CLOSE OUTSIDE IMAGE

    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {

            lightbox.style.display = "none";
            lightboxImg.src = "";

        }

    });


    // CLOSE WITH ESC

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            lightbox.style.display = "none";
            lightboxImg.src = "";

        }

    });

});