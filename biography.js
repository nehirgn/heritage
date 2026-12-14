const parameters = new URLSearchParams(window.location.search);
const womanId = Number(parameters.get("id"));

const selectedWoman = women.find(function(woman) {
    return woman.id === womanId;
});

if (selectedWoman) {

    document.getElementById("mainPhoto").src = selectedWoman.photo;
    document.getElementById("secondPhoto").src = selectedWoman.photo2;
    document.getElementById("thirdPhoto").src = selectedWoman.photo3;

    document.getElementById("womanName").textContent = selectedWoman.name;
    document.getElementById("womanDetails").textContent = selectedWoman.dates + " | " + selectedWoman.profession;
    document.getElementById("lifeStory").textContent = selectedWoman.lifeStory;
    document.getElementById("contributions").textContent = selectedWoman.contributions;

    document.getElementById("locationStory").textContent = selectedWoman.locationStory;
    document.getElementById("locationName").textContent = selectedWoman.location;
    document.getElementById("districtName").textContent = selectedWoman.district;
    document.getElementById("locationType").textContent = selectedWoman.type;
    document.getElementById("photoCaption").textContent = selectedWoman.location + " — " + selectedWoman.district;

    const sourceArea = document.getElementById("sources");

const sourceLines = selectedWoman.sources.split("\n");

sourceArea.innerHTML = "";

sourceLines.forEach(function(line) {
    if (line.startsWith("https://") || line.startsWith("http://")) {
        let link = document.createElement("a");

        link.href = line;
        link.textContent = "Visit Source ↗";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        sourceArea.appendChild(link);
    } else {
        sourceArea.appendChild(document.createTextNode(line));
    }

    sourceArea.appendChild(document.createElement("br"));
});

    document.title = selectedWoman.name + " | " + siteName;
    document.querySelector('meta[name="description"]').content =
    selectedWoman.description;

} else {
    document.getElementById("womanName").textContent = "Story Not Found";
}
