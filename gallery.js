const galleryList = document.getElementById("galleryList");

women.forEach(function(woman) {
    galleryList.innerHTML += `
        <section class="gallery-section">
            <h2>
                <a href="biography.html?id=${woman.id}" class="gallery-title">
                    ${woman.location}
                </a>
            </h2>

            <p class="gallery-location">${woman.district}, Istanbul</p>

            <div class="gallery-photos">
                <div class="gallery-photo">
                    <img src="${woman.photo}" alt="${woman.location} - Photo 1">
                </div>

                <div class="gallery-photo">
                    <img src="${woman.photo2}" alt="${woman.location} - Photo 2">
                </div>

                <div class="gallery-photo">
                    <img src="${woman.photo3}" alt="${woman.location} - Photo 3">
                </div>
            </div>
        </section>
    `;
});
