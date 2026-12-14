const photos = document.querySelectorAll(
    ".gallery-photos img, .biography-photo img, .biography-gallery img"
);

let currentIndex = 0;

const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close">×</button>
    <button class="lightbox-prev" aria-label="Previous">❮</button>
    <img id="lightboxImage" alt="Enlarged photograph">
    <button class="lightbox-next" aria-label="Next">❯</button>
    <p id="lightboxCounter"></p>
`;

document.body.appendChild(lightbox);

const lightboxImage = document.getElementById("lightboxImage");
const lightboxCounter = document.getElementById("lightboxCounter");

function showPhoto(index) {
    currentIndex = index;
    lightboxImage.src = photos[index].src;
    lightboxImage.alt = photos[index].alt;
    lightboxCounter.textContent = (index + 1) + " / " + photos.length;
}

photos.forEach(function(photo, index) {
    photo.addEventListener("click", function() {
        showPhoto(index);
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
    });
});

function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
}

function nextPhoto() {
    currentIndex++;

    if (currentIndex === photos.length) {
        currentIndex = 0;
    }

    showPhoto(currentIndex);
}

function previousPhoto() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = photos.length - 1;
    }

    showPhoto(currentIndex);
}

document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
document.querySelector(".lightbox-next").addEventListener("click", nextPhoto);
document.querySelector(".lightbox-prev").addEventListener("click", previousPhoto);

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", function(event) {
    if (lightbox.classList.contains("open")) {
        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            nextPhoto();
        }

        if (event.key === "ArrowLeft") {
            previousPhoto();
        }
    }
});
