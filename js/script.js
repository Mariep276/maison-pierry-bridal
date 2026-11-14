"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       MOBILE NAVIGATION
    ========================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-navigation");
    const navigationLinks = document.querySelectorAll(".navigation-list a");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {
            const menuIsOpen = navigation.classList.toggle("open");

            menuToggle.classList.toggle("open", menuIsOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                menuIsOpen.toString()
            );
        });

        navigationLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navigation.classList.remove("open");
                menuToggle.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    /* =========================
       SHARED IMAGE LIGHTBOX
    ========================= */

   const galleryImages = document.querySelectorAll(
    ".gallery-item img, " +
    ".collection-card img, " +
    ".gown-card img, " +
    ".experience-image img, " +
    ".venue-card img, " +
    ".about-philosophy-image img, " +
    ".about-experience-image img"
);

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("galleryLightboxImage");
    const lightboxClose = document.getElementById("galleryLightboxClose");


    if (
        galleryImages.length > 0 &&
        lightbox &&
        lightboxImage &&
        lightboxClose
    ) {

        const closeLightbox = () => {
            lightbox.classList.remove("active");
            lightboxImage.src = "";
            document.body.style.overflow = "";
        };


        galleryImages.forEach((image) => {

            image.addEventListener("click", () => {

                lightboxImage.src = image.src;
                lightboxImage.alt = image.alt || "";

                lightbox.classList.add("active");

                document.body.style.overflow = "hidden";
            });

        });


        lightboxClose.addEventListener("click", closeLightbox);


        lightbox.addEventListener("click", (event) => {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });


        document.addEventListener("keydown", (event) => {

            if (
                event.key === "Escape" &&
                lightbox.classList.contains("active")
            ) {
                closeLightbox();
            }

        });

    }

});