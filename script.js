const storyList = document.getElementById("storyList");
const searchInput = document.getElementById("searchInput");
const districtFilter = document.getElementById("districtFilter");
const locationFilter = document.getElementById("locationFilter");
const clearFilters = document.getElementById("clearFilters");
const resultCount = document.getElementById("resultCount");

function displayStories(stories) {
    storyList.innerHTML = "";

    stories.forEach(function(woman, index) {
        let cardClass = "story-card";

        if (index % 2 === 1) {
            cardClass = "story-card reverse";
        }

        let photo = "<p>Original photograph to be added.</p>";

        if (woman.photo) {
            photo = `<img src="${woman.photo}" alt="${woman.name}">`;
        }

        storyList.innerHTML += `
            <article class="${cardClass}">
                <div class="story-photo">
                    ${photo}
                </div>

                <div class="story-info">
                   <p class="story-number">${woman.name}</p>

                    <h3>${woman.location}</h3>
                    <p class="story-location">${woman.district}, Istanbul</p>

                    <a href="biography.html?id=${woman.id}" class="primary-button">
                        Read Her Story
                    </a>
                </div>
            </article>
        `;
    });

    resultCount.textContent = "Showing " + stories.length + " stories";

    if (stories.length === 0) {
        storyList.innerHTML = `<p class="no-results">No stories match your search.</p>`;
    }
}


function addFilterOptions(filter, property) {
    let values = [];

    women.forEach(function(woman) {
        let value = woman[property];

        if (!values.includes(value)) {
            values.push(value);
        }
    });

    values.sort();

    values.forEach(function(value) {
        let option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        filter.appendChild(option);
    });
}


function filterStories() {
    let searchText = searchInput.value.toLowerCase().trim();

    let filteredWomen = women.filter(function(woman) {
        let nameMatch = woman.name.toLowerCase().includes(searchText) ||
                        woman.location.toLowerCase().includes(searchText);

        let districtMatch = districtFilter.value === "all" ||
                            woman.district === districtFilter.value;

        let locationMatch = locationFilter.value === "all" ||
                            woman.type === locationFilter.value;

        return nameMatch && districtMatch && locationMatch;
    });

    displayStories(filteredWomen);
}


searchInput.addEventListener("input", filterStories);
districtFilter.addEventListener("change", filterStories);
locationFilter.addEventListener("change", filterStories);

clearFilters.addEventListener("click", function() {
    searchInput.value = "";
    districtFilter.value = "all";
    locationFilter.value = "all";

    filterStories();
});


addFilterOptions(districtFilter, "district");
addFilterOptions(locationFilter, "type");

displayStories(women);
